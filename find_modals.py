with open(r'C:\Datafishing\standalone_crm.html', 'r', encoding='utf-8') as f:
    for i, line in enumerate(f):
        if 'new-lead' in line:
            print(f'Line {i+1}: {line.strip()[:100]}')
        if 'new-lp' in line:
            print(f'Line {i+1}: {line.strip()[:100]}')
