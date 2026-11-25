with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

targets = [
    "currentRoute === 'new-lead-page'",
    "currentRoute === 'lead-exports-page'",
    "currentRoute === 'contact-imports-page'",
    "currentRoute === 'new-contact-import-page'",
    "currentRoute === 'segmentacoes'",
    "currentRoute === 'segmentation-builder'",
    "currentRoute === 'campos'",
    "currentRoute === 'new-custom-field-page'",
    "currentRoute === 'lead_scoring'"
]

for t in targets:
    for i, line in enumerate(lines):
        if t in line:
            print(f"=== {t} at line {i+1} ===")
            for j in range(i, min(i+25, len(lines))):
                print(f"{j+1}: {lines[j]}", end='')
            print()
