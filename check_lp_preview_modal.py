with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for j in range(6578, min(6630, len(lines))):
    print(f"{j+1}: {lines[j]}", end='')
