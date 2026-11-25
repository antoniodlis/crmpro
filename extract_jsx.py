import re

with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    text = f.read()

m = re.search(r'<script type="text/babel">([\s\S]*?)</script>', text)
if m:
    jsx = m.group(1)
    with open('extracted_script.jsx', 'w', encoding='utf-8') as fl:
        fl.write(jsx)
    print('JSX length:', len(jsx), 'lines:', jsx.count('\n'))
else:
    print('Script not found!')
