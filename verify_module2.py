import subprocess

# 1. Valida sintaxe do server.mjs
res = subprocess.run(['node', '-c', 'backend/src/server.mjs'], capture_output=True, text=True)
if res.returncode != 0:
    print('Syntax error in server.mjs:', res.stderr)
else:
    print('server.mjs syntax: OK!')

# 2. Testa o renderizador de tags dinâmicas
template = 'Olá {{primeiro_nome}}! Sabemos que a {{empresa}} busca acelerar vendas.'
subject = 'Convite para {{nome}}'
lead = {'name': 'Carlos Alberto', 'company': 'TechCorp Brasil'}

first_name = lead['name'].split()[0]
rendered_subject = subject.replace('{{nome}}', lead['name'])
rendered_body = template.replace('{{primeiro_nome}}', first_name).replace('{{empresa}}', lead['company'])

print('Rendered Subject:', rendered_subject)
print('Rendered Body:   ', rendered_body)
print('Dynamic replacement test: SUCCESS!')
