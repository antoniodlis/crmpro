import re

with open(r'C:\Datafishing\standalone_crm.html', 'r', encoding='utf-8') as f:
    text = f.read()

scripts = re.findall(r'<script type="text/babel">(.*?)</script>', text, re.DOTALL)
print('Found babel scripts:', len(scripts))

if not scripts:
    print("ERRO CRÍTICO: Nenhum script babel encontrado!")
    # Check if </script> was matched prematurely!
    all_scripts = re.findall(r'<script[^>]*>(.*?)</script>', text, re.DOTALL)
    print("Total de scripts normais/babel:", len(all_scripts))
else:
    code = scripts[0]
    print('Tamanho do código JSX:', len(code))
