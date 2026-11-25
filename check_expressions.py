import re

with open(r'C:\Datafishing\standalone_crm.html', 'r', encoding='utf-8') as f:
    content = f.read()

start_idx = content.find('<script type="text/babel">')
end_idx = content.find('</script>', start_idx)
script = content[start_idx:end_idx]

# Remove single line comments and multiline comments
script_clean = re.sub(r'//.*', '', script)
script_clean = re.sub(r'/\*[\s\S]*?\*/', '', script_clean)

# Remove all string literals: "...", '...', `...`
# (careful with escaped quotes)
script_no_strings = re.sub(r'"([^"\\]|\\.)*"', '""', script_clean)
script_no_strings = re.sub(r"'([^'\\]|\\.)*'", "''", script_no_strings)
# Template literals can contain ${...}, so let's handle them carefully:
# replace `...` that doesn't have ${ with ``
# or simply replace `string parts`
def clean_template(match):
    s = match.group(0)
    # replace literal text outside ${...}
    parts = re.split(r'(\$\{[^}]*\})', s)
    cleaned = []
    for p in parts:
        if p.startswith('${'):
            cleaned.append(p)
        else:
            cleaned.append('``')
    return ''.join(cleaned)

script_no_templates = re.sub(r'`([^`\\]|\\.)*`', clean_template, script_no_strings)

# Now in script_no_templates, let's find all identifiers inside expressions { ... } and JS statements
# Let's find all declared vars
declared = set()
for match in re.finditer(r'\b(?:const|let|var|function)\s+([a-zA-Z_$][a-zA-Z0-9_$]*)', script_clean):
    declared.add(match.group(1))

for match in re.finditer(r'const\s*\[\s*([^\]]+)\]', script_clean):
    for token in match.group(1).split(','):
        t = token.strip()
        if t:
            declared.add(t)

for match in re.finditer(r'const\s*\{\s*([^}]+)\}', script_clean):
    for token in match.group(1).split(','):
        t = token.strip().split(':')[0].strip()
        if t:
            declared.add(t)

# Arrow func params / func params
for match in re.finditer(r'\(([^)]*)\)\s*=>', script_clean):
    for p in match.group(1).split(','):
        p = p.strip()
        if p and re.match(r'^[a-zA-Z_$][a-zA-Z0-9_$]*$', p):
            declared.add(p)

# map/filter/find params: .map(item => or .map((item, idx) =>
for match in re.finditer(r'\.(?:map|filter|find|forEach|some|every)\s*\(\s*([a-zA-Z_$][a-zA-Z0-9_$]*)', script_clean):
    declared.add(match.group(1))

# Check expressions inside JSX: { ... }
expressions = re.findall(r'\{([^{}]+)\}', script_no_templates)

standard_js = {
    'window', 'document', 'console', 'navigator', 'localStorage', 'sessionStorage',
    'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Math', 'Date',
    'JSON', 'Array', 'Object', 'String', 'Number', 'Boolean', 'RegExp', 'Error',
    'parseInt', 'parseFloat', 'isNaN', 'isFinite', 'fetch', 'alert', 'confirm', 'prompt',
    'React', 'ReactDOM', 'useState', 'useEffect', 'useMemo', 'useCallback', 'useRef',
    'true', 'false', 'null', 'undefined', 'this', 'arguments', 'e', 'event',
    'target', 'value', 'checked', 'style', 'className', 'key', 'id'
}

missing_in_expr = set()
for expr in expressions:
    # find words that are not properties (i.e. not after a dot)
    # remove dot-properties: .property
    expr_no_prop = re.sub(r'\.[a-zA-Z_$][a-zA-Z0-9_$]*', '', expr)
    # remove object keys: key:
    expr_no_prop = re.sub(r'[a-zA-Z_$][a-zA-Z0-9_$]*\s*:', '', expr_no_prop)
    words = re.findall(r'\b([a-zA-Z_$][a-zA-Z0-9_$]*)\b', expr_no_prop)
    for w in words:
        if w not in declared and w not in standard_js and not w.isdigit():
            missing_in_expr.add(w)

print('UNDECALRED IDENTIFIERS IN EXPRESSIONS:')
for w in sorted(missing_in_expr):
    print(' ->', w)
