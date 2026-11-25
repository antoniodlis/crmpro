with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, l in enumerate(lines):
    if "currentRoute === 'segmentacoes'" in l:
        print(f"{i+1}: {l.strip()[:100]}")
    if "currentRoute === 'campos'" in l:
        print(f"{i+1}: {l.strip()[:100]}")
