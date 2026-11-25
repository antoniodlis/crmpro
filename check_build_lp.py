with open('build_lp_jsx.py', 'r', encoding='utf-8') as f:
    text = f.read()

import re
m = re.search(r'Componentes', text)
if m:
    print('Found Componentes in build_lp_jsx.py at', m.start())
    lines = text[:m.start()].count('\n')
    print('Line:', lines + 1)
    print(text[m.start()-100:m.start()+400])
