with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for j in range(288, 305):
    print(f"{j+1}: {lines[j]}", end='')

print("...")
for j in range(522, 538):
    print(f"{j+1}: {lines[j]}", end='')
