import subprocess
import time
import urllib.request
import json

p = subprocess.Popen(['node', 'backend/src/server.mjs'], stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
time.sleep(1.5)

try:
    with urllib.request.urlopen('http://localhost:4000/health') as r:
        print('HEALTH CHECK:', r.read().decode())
    with urllib.request.urlopen('http://localhost:4000/workflow-automation/api/actions') as r:
        actions = json.loads(r.read().decode())
        print(f'ACTIONS LOADED: {len(actions)} actions available!')
    with urllib.request.urlopen('http://localhost:4000/api/workflows') as r:
        wfs = json.loads(r.read().decode())
        print(f'WORKFLOWS LOADED: {len(wfs)} workflows available!')
        print('  First workflow name:', wfs[0]['name'])
    with urllib.request.urlopen('http://localhost:4000/api/analytics') as r:
        analytics = json.loads(r.read().decode())
        print('ANALYTICS:', analytics)
finally:
    p.terminate()
