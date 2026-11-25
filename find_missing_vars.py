import re
from collections import Counter

with open(r'C:\Datafishing\standalone_crm.html', 'r', encoding='utf-8') as f:
    content = f.read()

start_idx = content.find('<script type="text/babel">')
end_idx = content.find('</script>', start_idx)
script = content[start_idx:end_idx]

globals_allowed = {
    'window', 'document', 'console', 'navigator', 'localStorage', 'sessionStorage',
    'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Math', 'Date',
    'JSON', 'Array', 'Object', 'String', 'Number', 'Boolean', 'RegExp', 'Error',
    'parseInt', 'parseFloat', 'isNaN', 'isFinite', 'encodeURI', 'encodeURIComponent',
    'decodeURI', 'decodeURIComponent', 'fetch', 'alert', 'confirm', 'prompt',
    'React', 'ReactDOM', 'useState', 'useEffect', 'useMemo', 'useCallback', 'useRef',
    'e', 'ev', 'evt', 'event', 'item', 'idx', 'index', 'i', 'j', 'k', 'acc', 'val', 'v',
    'key', 't', 'cat', 'tpl', 'lp', 'lead', 'em', 'form', 'pop', 'seg', 'col', 'pipe',
    'act', 'trg', 'cond', 'action', 'task', 'notif', 'fld', 'opt', 'm', 'tab', 'btn',
    'true', 'false', 'null', 'undefined', 'this', 'arguments', 'newLead', 'createdLead',
    'duplicated', 'newLpItem', 'template', 'newCamp', 'newWf', 'newForm', 'newScoreGroup',
    'target', 'value', 'type', 'id', 'name', 'status', 'title', 'slug', 'visitors', 'conversions',
    'rate', 'date', 'themeColor', 'ctaText', 'headline', 'category', 'color', 'cta', 'preview',
    'desc', 'channel', 'leads', 'sales', 'conversionRate', 'growth', 'post', 'platform', 'content',
    'scheduledDate', 'scheduledTime', 'likes', 'comments', 'shares', 'metric', 'step', 'pos',
    'criteria', 'count', 'fieldsCount', 'trigger', 'views', 'selected', 'openRate', 'clickRate',
    'deals', 'totalValue', 'company', 'contact', 'score', 'days', 'phone', 'email', 'jobTitle',
    'stage', 'owner', 'profile', 'lastConversion', 'lastEvent', 'tags', 'lgpdConsent', 'notes',
    'timeline', 'points', 'totalLeads', 'group', 'newName', 'stepName', 'stepType', 'stepDesc',
    'prop', 'tag', 'catId', 'rule', 'field', 'op', 'val', 'val2', 'sub', 'ch', 'c', 'cls',
    'style', 'stroke', 'fill', 'viewBox', 'd', 'cx', 'cy', 'r', 'x', 'y', 'width', 'height',
    'href', 'target', 'rel', 'src', 'alt', 'className', 'onClick', 'onChange', 'onSubmit',
    'onKeyDown', 'onMouseEnter', 'onMouseLeave', 'placeholder', 'disabled', 'readOnly', 'value',
    'defaultValue', 'checked', 'defaultChecked', 'key', 'ref', 'autoFocus', 'required', 'strokeWidth',
    'strokeLinecap', 'strokeLinejoin', 'clipRule', 'fillRule', 'xmlns', 'viewBox', 'strokeDasharray',
    'strokeDashoffset', 'd', 'points', 'transform', 'opacity', 'cursor', 'pointerEvents',
    'toLocaleString', 'toLowerCase', 'toUpperCase', 'includes', 'filter', 'map', 'find', 'some',
    'every', 'reduce', 'slice', 'splice', 'push', 'join', 'split', 'trim', 'replace', 'match',
    'substring', 'startsWith', 'endsWith', 'normalize', 'now', 'toLocaleDateString', 'preventDefault',
    'stopPropagation', 'target', 'currentTarget', 'clipboard', 'writeText', 'classList', 'add', 'remove',
    'setAttribute', 'getAttribute', 'getElementById', 'querySelectorAll', 'querySelector', 'addEventListener'
}

# Find all declared identifiers in script
declared = set()

# const / let / var / function
for match in re.finditer(r'\b(?:const|let|var|function)\s+([a-zA-Z_$][a-zA-Z0-9_$]*)', script):
    declared.add(match.group(1))

# const [a, b] = ...
for match in re.finditer(r'const\s*\[\s*([^\]]+)\]', script):
    for token in match.group(1).split(','):
        t = token.strip()
        if t:
            declared.add(t)

# const { a, b } = ...
for match in re.finditer(r'const\s*\{\s*([^}]+)\}', script):
    for token in match.group(1).split(','):
        t = token.strip().split(':')[0].strip()
        if t:
            declared.add(t)

print(f'Total declared variables/functions: {len(declared)}')

# Now let\'s find all identifiers used in the script
used_identifiers = set(re.findall(r'\b([a-zA-Z_$][a-zA-Z0-9_$]*)\b', script))

# Check for any identifier that might be a React state variable or function:
missing = []
for word in used_identifiers:
    if word not in declared and word not in globals_allowed:
        # Check if it looks like a variable/function name used in expressions
        if any(c.isupper() for c in word) and not word.isupper():
            missing.append(word)

print('\nPotential missing variables/functions/states:')
for m in sorted(missing):
    # Count occurrences
    cnt = len(re.findall(r'\b' + m + r'\b', script))
    # Print sample line
    for line in script.splitlines():
        if re.search(r'\b' + m + r'\b', line) and not line.strip().startswith('//'):
            print(f'  {m} (used {cnt}x): {line.strip()[:80]}')
            break
