import json

with open('app.rdstation.com.br.har', 'r', encoding='utf-8', errors='ignore') as f:
    data = json.load(f)

all_actions = {}
for e in data['log']['entries']:
    url = e['request']['url']
    if '/workflow-automation/api/actions' in url:
        resp_text = e['response']['content'].get('text', '')
        if resp_text:
            try:
                actions = json.loads(resp_text)
                for a in actions:
                    a_type = a.get('type')
                    if a_type not in all_actions:
                        all_actions[a_type] = a
            except Exception:
                pass

with open('workflow_actions_schema.json', 'w', encoding='utf-8') as f:
    json.dump(all_actions, f, indent=2, ensure_ascii=False)

print(f"Saved {len(all_actions)} actions to workflow_actions_schema.json")
