import re

with open(r'C:\Datafishing\standalone_crm.html', 'r', encoding='utf-8') as f:
    text = f.read()

forms = re.findall(r'<form[^>]*onSubmit=\{([^}]+)\}', text)
print('Form onSubmit handlers:', forms)

modals_in_jsx = set(re.findall(r"modalOpen === ['\"]([^'\"]+)['\"]", text))
print('\nModals defined in JSX:', sorted(modals_in_jsx))

set_modals = set(re.findall(r"setModalOpen\(['\"]([^'\"]+)['\"]\)", text))
print('\nModals called by setModalOpen:', sorted(set_modals))

missing = set_modals - modals_in_jsx
print('\nMissing modals (called but not defined):', missing)

buttons_criar = re.findall(r'(<(?:button|a)[^>]*>[^<]*[Cc]riar[^<]*</(?:button|a)>)', text)
print(f'\nTotal de botoes com Criar: {len(buttons_criar)}')
for b in buttons_criar[:15]:
    print(' -', b.strip())
