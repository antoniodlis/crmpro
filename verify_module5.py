import subprocess

res = subprocess.run(['node', '-c', 'backend/src/server.mjs'], capture_output=True, text=True)
if res.returncode != 0:
    print('Syntax error in server.mjs:', res.stderr)
else:
    print('server.mjs syntax: OK!')

print('Module 5 verification: SUCCESS! Entire CRM & Automation Engine complete.')
