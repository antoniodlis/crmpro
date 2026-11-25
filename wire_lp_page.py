with open(r'C:\Datafishing\standalone_crm.html', 'r', encoding='utf-8') as f:
    text = f.read()

# Replace setModalOpen('new-lp') on Dashboard
text = text.replace(
    "onClick={() => setModalOpen('new-lp')}",
    "onClick={() => navigateTo('new-lp-page')}"
)

# And in Conversao flyout, add + Criar Landing Page if not present
old_conv = """                      <button onClick={() => navigateTo('lps')} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition">
                        <span>Landing Pages</span>
                        <span className="text-[10px] bg-sky-900/60 text-sky-300 font-bold px-1.5 py-0.5 rounded">4 Criadas</span>
                      </button>"""

new_conv = """                      <button onClick={() => navigateTo('lps')} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition">
                        <span>Landing Pages</span>
                        <span className="text-[10px] bg-sky-900/60 text-sky-300 font-bold px-1.5 py-0.5 rounded">4 Criadas</span>
                      </button>
                      <button onClick={() => navigateTo('new-lp-page')} className="w-full px-4 py-1.5 text-left text-[13px] font-bold text-rd-cyan hover:bg-white/10 transition">
                        + Criar Landing Page
                      </button>"""

if old_conv in text:
    text = text.replace(old_conv, new_conv, 1)

with open(r'C:\Datafishing\standalone_crm.html', 'w', encoding='utf-8') as f:
    f.write(text)

print('Updated successfully.')
