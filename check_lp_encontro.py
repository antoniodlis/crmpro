with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for j in range(1235, 1285):
    print(f"{j+1}: {lines[j]}", end='')
