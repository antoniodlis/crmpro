with open('backend/src/server.mjs', 'r', encoding='utf-8') as f:
    text = f.read()

import re
# Find all occurrences of 'pathname'
lines = text.splitlines()
for i, line in enumerate(lines):
    if 'pathname' in line and ('if (' in line or 'else if (' in line):
        print(f"{i+1}: {line.strip()}")
