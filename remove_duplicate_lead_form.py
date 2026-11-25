with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    text = f.read()

target = "      const [newLeadForm, setNewLeadForm] = useState({ name: '', email: '', company: '', jobTitle: '', phone: '', profile: 'A', tags: '' });\n"
if target in text:
    text = text.replace(target, '')
    print("✓ Removida duplicata de newLeadForm")
else:
    print("⚠️ Target não encontrado")

with open('standalone_crm.html', 'w', encoding='utf-8') as f:
    f.write(text)

# Also update extracted_script.jsx
import re
m = re.search(r'<script type="text/babel">([\s\S]*?)</script>', text)
if m:
    with open('extracted_script.jsx', 'w', encoding='utf-8') as f:
        f.write(m.group(1))
    print("✓ extracted_script.jsx atualizado")
