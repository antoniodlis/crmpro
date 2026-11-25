with open('C:\\Datafishing\\standalone_crm.html', 'r', encoding='utf-8') as f:
    c = f.read()

idx1 = c.find("activeFlyoutMenu === 'contatos' && (")
idx2 = c.find("activeFlyoutMenu === 'canais' && (", idx1)
print('idx1:', idx1, 'idx2:', idx2)
print(repr(c[idx1:idx2]))
