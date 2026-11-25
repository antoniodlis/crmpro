with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for j in range(2135, 2190):
    print(f"{j+1}: {lines[j]}", end='')
