import json

with open('app.rdstation.com.br.har', 'r', encoding='utf-8', errors='ignore') as f:
    data = json.load(f)

for e in data['log']['entries']:
    url = e['request']['url']
    if 'automation-frontend-editor' in url:
        body = json.loads(e['response']['content'].get('text', '{}'))
        print("=== automation-frontend-editor keys ===", body.keys())
        print("assets:", body.get('assets'))
    if 'automation-triggers' in url:
        body = json.loads(e['response']['content'].get('text', '{}'))
        print("=== automation-triggers keys ===", body.keys())
        print("assets:", body.get('assets'))
