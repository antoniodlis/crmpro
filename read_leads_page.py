with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for j in range(4054, min(4130, len(lines))):
    print(f"{j+1}: {lines[j]}", end='')
