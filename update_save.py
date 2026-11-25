with open(r'C:\Datafishing\standalone_crm.html', 'r', encoding='utf-8') as f:
    content = f.read()

target = '''                      <button
                        onClick={() => {
                          setLandingPages(landingPages.map(lp => lp.id === selectedLp.id ? selectedLp : lp));
                          showToast(`Landing Page "${selectedLp.title}" salva e publicada com sucesso!`);
                        }}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-1.5 rounded-lg text-xs font-bold shadow-xs transition cursor-pointer"
                      >
                        ✓ Salvar e Publicar
                      </button>'''

replacement = '''                      <button
                        onClick={() => {
                          setLandingPages(landingPages.map(lp => lp.id === selectedLp.id ? selectedLp : lp));
                          showToast(`Landing Page "${selectedLp.title}" salva e publicada com sucesso!`);
                          setTimeout(() => navigateTo('lps'), 400);
                        }}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-1.5 rounded-lg text-xs font-bold shadow-xs transition cursor-pointer"
                      >
                        ✓ Salvar e Publicar
                      </button>'''

if target in content:
    content = content.replace(target, replacement, 1)
    with open(r'C:\Datafishing\standalone_crm.html', 'w', encoding='utf-8') as f:
        f.write(content)
    print('SUCCESS: Updated Salvar e Publicar to navigate back!')
else:
    print('ERROR: Target not found!')
