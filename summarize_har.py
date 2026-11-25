import json
from urllib.parse import urlparse

with open('app.rdstation.com.br.har', 'r', encoding='utf-8', errors='ignore') as f:
    data = json.load(f)

print(f"Total entries: {len(data['log']['entries'])}")
summary = []
for idx, e in enumerate(data['log']['entries']):
    req = e['request']
    res = e['response']
    url = req['url']
    method = req['method']
    status = res['status']
    mime = res.get('content', {}).get('mimeType', '')
    p = urlparse(url)
    summary.append({
        'idx': idx,
        'method': method,
        'domain': p.netloc,
        'path': p.path,
        'query': p.query,
        'status': status,
        'mime': mime
    })

with open('har_summary.json', 'w', encoding='utf-8') as f:
    json.dump(summary, f, indent=2)

print("Saved har_summary.json")
