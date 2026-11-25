with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if 'const getRouteFromUrl' in line:
        for j in range(i, min(i+40, len(lines))):
            print(f"{j+1}: {lines[j]}", end='')
        break

print("\n--- NAVIGATETO ---")
for i, line in enumerate(lines):
    if 'const navigateTo =' in line:
        for j in range(i, min(i+40, len(lines))):
            print(f"{j+1}: {lines[j]}", end='')
        break
