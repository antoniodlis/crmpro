with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for j in range(285, 335):
    print(f"{j+1}: {lines[j]}", end='')

print("\n--- FAIXA VERTICAL E CANVAS ---")
for j in range(520, 585):
    print(f"{j+1}: {lines[j]}", end='')
