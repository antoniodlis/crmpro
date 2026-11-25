with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

print("=== SEGMENTAÇÕES (3750-3790) ===")
for j in range(3750, min(3790, len(lines))):
    print(f"{j+1}: {lines[j]}", end='')

print("\n=== CAMPOS (4715-4755) ===")
for j in range(4715, min(4755, len(lines))):
    print(f"{j+1}: {lines[j]}", end='')
