import json

with open('C:/Datafishing/app.rdstation.com.br.har', 'r', encoding='utf-8', errors='ignore') as f:
    har = json.load(f)

entries = har.get('log', {}).get('entries', [])
print(f"Total entries: {len(entries)}")

for i, e in enumerate(entries):
    req = e.get('request', {})
    res = e.get('response', {})
    url = req.get('url', '')
    method = req.get('method', '')
    status = res.get('status', 0)
    mime = res.get('content', {}).get('mimeType', '')
    size = res.get('content', {}).get('size', 0)
    print(f"[{i}] {method} {status} ({mime}, {size}b): {url[:100]}")
