# patch_lpeditor_complete.py
with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Add local toast to LPEditor
old_lpeditor_head = r'''    function LPEditor({ lpItem, onBack, onSave, onAdvance, onPreview, showToast }) {
      const [currentLp, setCurrentLp] = useState({'''

new_lpeditor_head = r'''    function LPEditor({ lpItem, onBack, onSave, onAdvance, onPreview, showToast }) {
      const [editorToast, setEditorToast] = useState(null);
      const notify = (msg) => {
        setEditorToast(msg);
        if (showToast) showToast(msg);
        setTimeout(() => setEditorToast(null), 3000);
      };

      const [currentLp, setCurrentLp] = useState({'''

if old_lpeditor_head in content:
    content = content.replace(old_lpeditor_head, new_lpeditor_head)
    print("✓ Local toast adicionado a LPEditor")
else:
    print("⚠️ LPEditor head não encontrado")

# 2. Replace showToast calls inside LPEditor with notify
# Let's inspect where showToast was called inside LPEditor
content = content.replace("showToast(`Componente \"${compName}\" adicionado à página!`);", "notify(`Componente \"${compName}\" adicionado à página!`);")
content = content.replace("showToast('Bloco removido.');", "notify('Bloco removido.');")
content = content.replace("showToast('Desfazer (Ctrl+Z)')", "notify('Desfazer (Ctrl+Z)')")
content = content.replace("showToast('Refazer (Ctrl+Y)')", "notify('Refazer (Ctrl+Y)')")
content = content.replace("showToast('Painel de Regras de Conteúdo Personalizado aberto!');", "notify('Painel de Regras de Conteúdo Personalizado aberto!');")
content = content.replace("showToast('Simulação: Inscrição confirmada com sucesso!')", "notify('Simulação: Inscrição confirmada com sucesso!')")

# 3. Add avatar to topbar of LPEditor
old_topbar_right = r'''              {/* Dropdown Conteúdo Dinâmico */}
              <div className="relative">
                <button
                  onClick={() => setShowDynamicMenu(!showDynamicMenu)}
                  className="text-slate-700 hover:text-[#008299] font-bold px-2 py-1 flex items-center space-x-1 cursor-pointer"
                >
                  <span>🔀 Conteúdo dinâmico</span>
                  <span className="text-[10px]">▾</span>
                </button>
                {showDynamicMenu && (
                  <div className="absolute right-0 top-8 w-56 bg-white border border-slate-200 rounded-xl shadow-xl z-50 p-2 font-medium animate-fadeIn">
                    <div className="text-[10px] uppercase font-bold text-slate-400 px-2 py-1">Regras de Segmentação</div>
                    <button
                      onClick={() => { setShowDynamicMenu(false); setShowRulePopup(true); }}
                      className="w-full text-left px-2 py-1.5 hover:bg-sky-50 rounded text-[#008299] font-bold"
                    >
                      + Criar nova regra personalizada
                    </button>
                  </div>
                )}
              </div>

              {/* Botão Pré-visualizar */}'''

new_topbar_right = r'''              {/* Dropdown Conteúdo Dinâmico */}
              <div className="relative">
                <button
                  onClick={() => setShowDynamicMenu(!showDynamicMenu)}
                  className="text-slate-700 hover:text-[#008299] font-bold px-2 py-1 flex items-center space-x-1 cursor-pointer"
                >
                  <span>✨ Conteúdo dinâmico</span>
                  <span className="text-[10px]">▾</span>
                </button>
                {showDynamicMenu && (
                  <div className="absolute right-0 top-8 w-56 bg-white border border-slate-200 rounded-xl shadow-xl z-50 p-2 font-medium animate-fadeIn">
                    <div className="text-[10px] uppercase font-bold text-slate-400 px-2 py-1">Regras de Segmentação</div>
                    <button
                      onClick={() => { setShowDynamicMenu(false); setShowRulePopup(true); }}
                      className="w-full text-left px-2 py-1.5 hover:bg-sky-50 rounded text-[#008299] font-bold"
                    >
                      + Criar nova regra personalizada
                    </button>
                  </div>
                )}
              </div>

              {/* Avatar do Usuário com notificação (1:1 com RD Station Imagem 1) */}
              <div className="relative cursor-pointer hover:opacity-90 transition px-1" title="Perfil do usuário">
                <div className="w-7 h-7 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center font-bold text-slate-700 text-xs shadow-2xs">
                  👤
                </div>
                <span className="absolute top-0 right-0.5 w-2 h-2 bg-pink-500 rounded-full border border-white"></span>
              </div>

              {/* Botão Pré-visualizar */}'''

if old_topbar_right in content:
    content = content.replace(old_topbar_right, new_topbar_right)
    print("✓ Avatar e Conteúdo Dinâmico atualizados no Topbar do LPEditor")
else:
    print("⚠️ Topbar right não encontrado exatamente")

# 4. Reorder editor body: Vertical dark rail FIRST, then white drawer, then canvas
old_body_start = r'''          {/* ======================================================== */}
          {/* 2. CORPO DO EDITOR (PAINEL BRANCO + FAIXA CIANO + CANVAS FULL BLEED) */}
          {/* ======================================================== */}
          <div className="flex-1 flex overflow-hidden relative">
            {/* PAINEL LATERAL ESQUERDO BRANCO (300px) */}
            <div className="w-[310px] bg-white border-r border-slate-200 p-5 overflow-y-auto shrink-0 shadow-xs z-20 flex flex-col justify-between">'''

new_body_start = r'''          {/* ======================================================== */}
          {/* 2. CORPO DO EDITOR (FAIXA ESCURA + PAINEL BRANCO + CANVAS FULL BLEED 1:1) */}
          {/* ======================================================== */}
          <div className="flex-1 flex overflow-hidden relative">
            {/* FAIXA VERTICAL ESCURA DE FERRAMENTAS NA EXTREMA ESQUERDA (46px) 1:1 RD STATION */}
            <div className="w-[46px] bg-[#0C3243] flex flex-col items-center py-4 space-y-4 text-white shrink-0 z-30 shadow-md border-r border-slate-800">
              <button
                onClick={() => setActiveTool('add')}
                className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-lg transition cursor-pointer ${
                  activeTool === 'add' ? 'bg-[#00A4B8] text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-white/10'
                }`}
                title="Adicionar componentes (+)"
              >
                +
              </button>

              <button
                onClick={() => setActiveTool('layers')}
                className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm transition cursor-pointer ${
                  activeTool === 'layers' ? 'bg-[#00A4B8] text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-white/10'
                }`}
                title="Conteúdo / Camadas (🗂)"
              >
                🗂
              </button>

              <button
                onClick={() => setActiveTool('gear')}
                className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm transition cursor-pointer ${
                  activeTool === 'gear' ? 'bg-[#00A4B8] text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-white/10'
                }`}
                title="Configurações da Página (⚙)"
              >
                ⚙
              </button>

              <button
                onClick={() => setActiveTool('selected')}
                className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm transition cursor-pointer ${
                  activeTool === 'selected' ? 'bg-[#00A4B8] text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-white/10'
                }`}
                title="Componente Selecionado (🧩)"
              >
                🧩
              </button>
            </div>

            {/* PAINEL LATERAL ESQUERDO BRANCO (310px) 1:1 RD STATION */}
            <div className="w-[310px] bg-white border-r border-slate-200 p-5 overflow-y-auto shrink-0 shadow-xs z-20 flex flex-col justify-between">'''

if old_body_start in content:
    content = content.replace(old_body_start, new_body_start)
    print("✓ Faixa escura movida para a extrema esquerda do LPEditor")
else:
    print("⚠️ Body start não encontrado")

# 5. Remove the old cyan rail that was between the drawer and the canvas
old_cyan_rail = r'''            {/* FAIXA VERTICAL CIANO LATERAL DE FERRAMENTAS (42px) */}
            <div className="w-[42px] bg-[#00A4B8] flex flex-col items-center py-3 space-y-3 text-white shrink-0 shadow-md z-20">
              <button
                onClick={() => setActiveTool('add')}
                className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-lg transition cursor-pointer ${
                  activeTool === 'add' ? 'bg-[#0C3243] text-white shadow-md' : 'hover:bg-white/20'
                }`}
                title="Adicionar componentes (+)"
              >
                +
              </button>

              <button
                onClick={() => setActiveTool('layers')}
                className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm transition cursor-pointer ${
                  activeTool === 'layers' ? 'bg-[#0C3243] text-white shadow-md' : 'hover:bg-white/20'
                }`}
                title="Conteúdo / Camadas (🗂)"
              >
                🗂
              </button>

              <button
                onClick={() => setActiveTool('gear')}
                className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm transition cursor-pointer ${
                  activeTool === 'gear' ? 'bg-[#0C3243] text-white shadow-md' : 'hover:bg-white/20'
                }`}
                title="Configurações da Página (⚙)"
              >
                ⚙
              </button>

              <button
                onClick={() => setActiveTool('selected')}
                className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm transition cursor-pointer ${
                  activeTool === 'selected' ? 'bg-[#0C3243] text-white shadow-md' : 'hover:bg-white/20'
                }`}
                title="Componente Selecionado (🧩)"
              >
                🧩
              </button>
            </div>'''

if old_cyan_rail in content:
    content = content.replace(old_cyan_rail, '')
    print("✓ Antiga faixa ciano removida entre gaveta e canvas")
else:
    print("⚠️ Antiga faixa ciano não encontrada exatamente")

# 6. Add toast renderer at bottom of LPEditor
old_lpeditor_footer = r'''                {/* 3. RODAPÉ DO CANVAS */}
                <div className="pt-12 pb-2 text-center text-xs text-white/50">
                  © Todos os direitos reservados.
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }'''

new_lpeditor_footer = r'''                {/* 3. RODAPÉ DO CANVAS */}
                <div className="pt-12 pb-2 text-center text-xs text-white/50">
                  © Todos os direitos reservados.
                </div>
              </div>
            </div>
          </div>

          {/* Toast Flutuante no Editor */}
          {editorToast && (
            <div className="fixed bottom-6 right-6 z-50 bg-[#0C3243] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center space-x-3 border border-[#00A4B8] animate-bounce">
              <span className="text-[#00C0DB] font-bold text-lg">✓</span>
              <span className="text-sm font-semibold">{editorToast}</span>
            </div>
          )}
        </div>
      );
    }'''

if old_lpeditor_footer in content:
    content = content.replace(old_lpeditor_footer, new_lpeditor_footer)
    print("✓ Toast flutuante adicionado ao rodapé do LPEditor")
else:
    print("⚠️ Rodapé do LPEditor não encontrado")

with open('standalone_crm.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Gravação de standalone_crm.html com melhorias do LPEditor concluída.")
