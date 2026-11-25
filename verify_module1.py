import subprocess
import time
import urllib.request
import json

# Testa a validação do server.mjs
res = subprocess.run(['node', '-c', 'backend/src/server.mjs'], capture_output=True, text=True)
if res.returncode != 0:
    print('Syntax error in server.mjs:', res.stderr)
else:
    print('server.mjs syntax: OK!')

# Testa o schema da base de dados e campos de lead
with open('backend/src/data/database.json', 'r', encoding='utf-8') as f:
    data = json.load(f)
    print(f'Database has {len(data.get("leads", []))} leads loaded.')
    first = data['leads'][0]
    print(f'Sample lead: {first["name"]} ({first["email"]}) - Stage: {first["lifecycle_stage"]}')
