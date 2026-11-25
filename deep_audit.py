import re

with open(r'C:\Datafishing\standalone_crm.html', 'r', encoding='utf-8') as f:
    text = f.read()

scripts = re.findall(r'<script type="text/babel">(.*?)</script>', text, re.DOTALL)
if not scripts:
    print("ERRO: script babel não encontrado!")
    exit(1)

code = scripts[0]

# Check template strings backticks
backtick_count = code.count('`')
print(f"Total de crases (`): {backtick_count} (deve ser par: {backtick_count % 2 == 0})")

# Check string quotes
single_quotes = code.count("'")
print(f"Total de aspas simples ('): {single_quotes} (par: {single_quotes % 2 == 0})")

# Check all useState declarations
states = set(re.findall(r'const \[(\w+),\s*set\w+\]\s*=\s*useState', code))
print(f"Total de estados useState: {len(states)}")
print("Alguns estados:", sorted(list(states))[:10])

# Check all function declarations
funcs = set(re.findall(r'const (\w+)\s*=\s*(?:\([^)]*\)|[a-zA-Z0-9_]+)\s*=>', code))
print(f"Total de funções const: {len(funcs)}")

# Check for undefined variables in onClick
onclicks = re.findall(r'onClick=\{([^}]+)\}', code)
print(f"Total de handlers onClick: {len(onclicks)}")
missing_refs = set()
for oc in onclicks:
    # find identifiers
    tokens = re.findall(r'\b([a-zA-Z_]\w*)\b', oc)
    for tok in tokens:
        if tok in ['onClick', 'e', 'stopPropagation', 'preventDefault', 'setModalOpen', 'showToast', 'navigateTo', 'setSelectedLeadId', 'setActiveFlyoutMenu', 'setFunnelDrawer', 'setShowPeriodPicker', 'setActiveFunnelStage', 'setImportStep', 'setSocialTab', 'setAnalyticsPeriod', 'setSettingsTab', 'setNewPostNetworks', 'newPostNetworks', 'setNewPostText', 'prompt', 'alert', 'console', 'log', 'Math', 'Date', 'Number', 'true', 'false', 'null', 'undefined']:
            continue
        if tok not in states and tok not in funcs:
            # check if defined in file
            if f'const {tok}' not in code and f'let {tok}' not in code and f'function {tok}' not in code:
                missing_refs.add(tok)

print("Possíveis referências não definidas em onClick:", missing_refs)
