import os

with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    text = f.read()

routes = [
    'new-lead-page',
    'lead-exports-page',
    'contact-imports-page',
    'new-contact-import-page',
    'segmentacoes',
    'segmentation-builder',
    'campos',
    'new-custom-field-page',
    'lead_scoring',
    'lps',
    'lp-editor',
    'lp-details',
    'new-lp-page'
]

for r in routes:
    count = text.count(f"currentRoute === '{r}'")
    print(f"{r}: {count} occurrences")
