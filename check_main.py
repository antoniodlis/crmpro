with open('C:\\Datafishing\\standalone_crm.html', 'r', encoding='utf-8') as f:
    c = f.read()

idx_main = c.find("</main>")
print('Index of </main>:', idx_main)
print(repr(c[idx_main-300:idx_main]))
