with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for j in range(3030, min(3120, len(lines))):
    print(f"{j+1}: {lines[j]}", end='')
