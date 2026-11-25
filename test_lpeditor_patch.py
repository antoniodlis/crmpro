# patch_lpeditor_layout.py
with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    text = f.read()

# Let's inspect where LPEditor body starts and ends
m_start = text.find('{/* 2. CORPO DO EDITOR (PAINEL BRANCO + FAIXA CIANO + CANVAS FULL BLEED) */}')
if m_start == -1:
    print('Marker not found!')
else:
    print('Found at', m_start)
