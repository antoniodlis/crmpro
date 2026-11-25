# test_syntax_builder.py
import re

with open(r'C:\Datafishing\standalone_crm.html', 'r', encoding='utf-8') as f:
    content = f.read()

print("File length:", len(content))
