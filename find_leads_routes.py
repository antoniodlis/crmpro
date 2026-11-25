with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if "currentRoute === 'leads'" in line:
        print(f"{i+1}: {line.strip()[:100]}")
