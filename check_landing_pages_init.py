with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if "const [landingPages" in line:
        for j in range(i, min(i+70, len(lines))):
            print(f"{j+1}: {lines[j]}", end='')
        break
