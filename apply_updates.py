import re

def main():
    with open('C:\\Datafishing\\standalone_crm.html', 'r', encoding='utf-8') as f:
        c = f.read()

    # 1. Update leadScoringTab to 'interesse'
    c = c.replace("useState('perfil'); // 'perfil', 'interesse'", "useState('interesse'); // 'perfil', 'interesse'")

    # 2. Update Contatos flyout
    idx1 = c.find("activeFlyoutMenu === 'contatos' && (")
    idx2 = c.find("{/* 2. CANAIS */}", idx1)
    if idx1 != -1 and idx2 != -1:
        new_contatos = """activeFlyoutMenu === 'contatos' && (
                  <div className="py-2 w-64 bg-[#0a1926] text-white rounded-xl shadow-2xl border border-slate-700/60 animate-fadeIn">
                    <div className="px-5 py-2 text-sm font-bold text-[#00C0DB] tracking-wide">
                      Contatos
                    </div>
                    <div className="py-1 space-y-0.5">
                      <button onClick={() => navigateTo('leads')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition cursor-pointer">
                        <span>Base de Leads</span>
                      </button>
                      <button onClick={() => { setModalOpen('export-leads'); setActiveFlyoutMenu(null); }} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Exportação de Leads</span>
                      </button>
                      <button onClick={() => { setModalOpen('import-leads'); setActiveFlyoutMenu(null); }} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Importação de Leads</span>
                      </button>

                      <div className="border-t border-slate-700/60 my-1.5"></div>

                      <div className="px-5 pt-1.5 pb-1 text-xs font-bold text-slate-300">
                        Segmentação
                      </div>
                      <button onClick={() => navigateTo('segmentacoes')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Criar Segmentação</span>
                      </button>

                      <div className="border-t border-slate-700/60 my-1.5"></div>

                      <button onClick={() => navigateTo('campos')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Campos Personalizados</span>
                      </button>
                      <button onClick={() => navigateTo('lead_scoring')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Lead Scoring</span>
                      </button>
                      <button onClick={() => { showToast('Lista Inteligente (Disponível no Plano Advanced)'); setActiveFlyoutMenu(null); }} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition cursor-pointer">
                        <span>Lista Inteligente</span>
                        <span className="text-[9px] bg-[#7928CA] text-white font-black px-1.5 py-0.5 rounded uppercase">PLANO ADVANCED</span>
                      </button>
                      <button onClick={() => navigateTo('email_validator')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition cursor-pointer">
                        <span>Validador de E-mail</span>
                        <span className="text-[9px] bg-[#00C0DB] text-[#0C3243] font-black px-1.5 py-0.5 rounded uppercase">NOVO</span>
                      </button>
                    </div>
                  </div>
                )}

                """
        c = c[:idx1] + new_contatos + c[idx2:]
        print('Updated Contatos flyout!')
    else:
        print('Could not find Contatos flyout boundary!')

    with open('C:\\Datafishing\\standalone_crm.html', 'w', encoding='utf-8') as f:
        f.write(c)

if __name__ == '__main__':
    main()
