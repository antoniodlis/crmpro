with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for j in range(150, 290):
    print(f"{j+1}: {lines[j]}", end='')
