# create_full_lp_editor.py
import re

def get_lp_editor_component():
    return r'''    // ========================================================
    // COMPONENTE DEDICADO: EDITOR VISUAL DE LANDING PAGE 1:1 RD STATION
    // ========================================================
    function LPEditor({ lpItem, onBack, onSave, onAdvance, onPreview, showToast }) {
      const [currentLp, setCurrentLp] = useState({
        ...lpItem,
        headline: lpItem.headline || lpItem.title || 'Orientações sobre jornada de trabalho 5x2 no comércio varejista',
        eventTag: lpItem.eventTag || '2° ENCONTRO DE CONTADORES',
        eventDate: lpItem.eventDate || '17/11/2026',
        eventTime: lpItem.eventTime || '14h00',
        eventLocation: lpItem.eventLocation || 'Rua Caraguatatuba n°17 Centro - Guarulhos',
        eventNotice: lpItem.eventNotice || 'A participação será confirmada por e-mail, no dia 16/11/2026 (segunda-feira).',
        formTitle: lpItem.formTitle || 'Faça sua inscrição!',
        formSubtitle: lpItem.formSubtitle || 'VAGAS LIMITADAS!',
        formNotice: lpItem.formNotice || 'Somente 40 disponíveis!',
        ctaText: lpItem.ctaText || 'FAZER INSCRIÇÃO',
        addedBlocks: lpItem.addedBlocks || []
      });

      const [device, setDevice] = useState('desktop'); // 'desktop', 'mobile'
      const [activeTool, setActiveTool] = useState('add'); // 'add', 'layers', 'gear', 'selected'
      const [pageWidth, setPageWidth] = useState('compact'); // 'compact', 'full'
      const [showGrids, setShowGrids] = useState(false);
      const [selectedElement, setSelectedElement] = useState(null); // 'headline', 'eventTag', 'dateTime', 'form', 'cta'
      const [showRulePopup, setShowRulePopup] = useState(true);
      const [showMoreActionsMenu, setShowMoreActionsMenu] = useState(false);
      const [showDynamicMenu, setShowDynamicMenu] = useState(false);

      // Ações dos 12 Componentes Oficiais
      const componentsList = [
        { id: 'section', name: 'Seção', icon: '◫' },
        { id: 'row', name: 'Linha', icon: '☰' },
        { id: 'column', name: 'Coluna', icon: '❚❚' },
        { id: 'box', name: 'Caixa', icon: '▢' },
        { id: 'text', name: 'Texto', icon: 'T' },
        { id: 'button', name: 'Botão (CTA)', icon: '▭' },
        { id: 'image', name: 'Imagem', icon: '🖼' },
        { id: 'social', name: 'Redes Sociais', icon: '🔗' },
        { id: 'counter', name: 'Contador', icon: '⏱' },
        { id: 'video', name: 'Vídeo', icon: '▶' },
        { id: 'menu', name: 'Menu', beta: true, icon: '≡' },
        { id: 'html', name: 'HTML', icon: '</>' },
      ];

      const handleAddComponent = (compName) => {
        const newBlock = {
          id: `blk-${Date.now()}`,
          name: compName,
          title: `Novo Bloco de ${compName}`,
          content: `Conteúdo configurável do bloco ${compName}. Clique para editar propriedades.`
        };
        setCurrentLp(prev => ({
          ...prev,
          addedBlocks: [...prev.addedBlocks, newBlock]
        }));
        setSelectedElement(newBlock.id);
        setActiveTool('selected');
        showToast(`Componente "${compName}" adicionado à página!`);
      };

      const handleRemoveBlock = (blockId) => {
        setCurrentLp(prev => ({
          ...prev,
          addedBlocks: prev.addedBlocks.filter(b => b.id !== blockId)
        }));
        setSelectedElement(null);
        showToast('Bloco removido.');
      };

      return (
        <div className="flex flex-col h-screen w-screen bg-[#F0F2F4] overflow-hidden text-slate-800 select-none font-sans">
          {/* ======================================================== */}
          {/* 1. TOPBAR OFICIAL RD MARKETING 1:1 */}
          {/* ======================================================== */}
          <header className="h-14 bg-white border-b border-slate-200 px-4 flex items-center justify-between shrink-0 shadow-xs z-30">
            {/* Esquerda: Logo RD, Voltar, Nome da LP, Desfazer/Refazer e Sincronização */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2 mr-1">
                <OrigamiIcon />
                <span className="font-black text-sm tracking-tight text-[#0C3243]">RD Marketing</span>
              </div>

              <button
                onClick={onBack}
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-700 font-bold transition cursor-pointer text-lg"
                title="Voltar para Landing Pages"
              >
                ←
              </button>

              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={currentLp.title}
                  onChange={(e) => setCurrentLp({ ...currentLp, title: e.target.value })}
                  className="font-extrabold text-sm text-[#0C3243] bg-transparent hover:bg-slate-50 focus:bg-white border border-transparent hover:border-slate-300 focus:border-[#00A4B8] rounded px-2 py-1 outline-none transition"
                  title="Clique para renomear a Landing Page"
                />
              </div>

              <div className="flex items-center space-x-1 pl-2 text-slate-400 text-xs">
                <button onClick={() => showToast('Desfazer (Ctrl+Z)')} className="p-1 hover:text-slate-700 font-bold" title="Desfazer">↶</button>
                <button onClick={() => showToast('Refazer (Ctrl+Y)')} className="p-1 hover:text-slate-700 font-bold" title="Refazer">↷</button>
                <span className="text-emerald-500 ml-1.5 text-xs flex items-center space-x-1 font-semibold" title="Salvamento automático ativado">
                  <span>☁</span>
                  <span>✓</span>
                </span>
              </div>
            </div>

            {/* Centro: Alternador de Viewport (Desktop / Mobile) */}
            <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs font-bold shadow-2xs">
              <button
                onClick={() => setDevice('desktop')}
                className={`px-3 py-1.5 rounded-md flex items-center space-x-1.5 transition cursor-pointer ${
                  device === 'desktop'
                    ? 'bg-[#0C3243] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Visualização em Desktop"
              >
                <span>💻</span>
                <span>Desktop</span>
              </button>
              <button
                onClick={() => setDevice('mobile')}
                className={`px-3 py-1.5 rounded-md flex items-center space-x-1.5 transition cursor-pointer ${
                  device === 'mobile'
                    ? 'bg-[#00C0DB] text-[#0C3243] font-black shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Visualização em Mobile"
              >
                <span>📱</span>
                <span>Mobile</span>
              </button>
            </div>

            {/* Direita: Ferramentas, Conteúdo Dinâmico, Pré-visualizar, Salvar e Avançar */}
            <div className="flex items-center space-x-3 text-xs">
              {/* Menu de Mais Ações */}
              <div className="relative">
                <button
                  onClick={() => setShowMoreActionsMenu(!showMoreActionsMenu)}
                  className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-lg"
                  title="Mais ações"
                >
                  ⋮
                </button>
                {showMoreActionsMenu && (
                  <div className="absolute right-0 top-10 w-48 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1 font-semibold animate-fadeIn">
                    <button onClick={() => { setShowMoreActionsMenu(false); showToast('Histórico de versões carregado.'); }} className="w-full px-4 py-2 hover:bg-slate-50 text-left">Histórico de versões</button>
                    <button onClick={() => { setShowMoreActionsMenu(false); showToast('Configurações de SEO abertas.'); }} className="w-full px-4 py-2 hover:bg-slate-50 text-left">Configurações de SEO</button>
                    <button onClick={() => { setShowMoreActionsMenu(false); showToast('Configurações avançadas.'); }} className="w-full px-4 py-2 hover:bg-slate-50 text-left">Código Customizado (CSS/JS)</button>
                  </div>
                )}
              </div>

              {/* Dropdown Conteúdo Dinâmico */}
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

              {/* Botão Pré-visualizar */}
              <button
                onClick={onPreview}
                className="text-slate-700 hover:text-slate-900 font-bold px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center space-x-1.5 cursor-pointer"
              >
                <span>▶</span>
                <span>Pré-visualizar</span>
              </button>

              {/* Botão Salvar (Link azul) */}
              <button
                onClick={() => onSave(currentLp)}
                className="text-[#008299] hover:underline font-bold px-2 py-1 cursor-pointer"
              >
                Salvar
              </button>

              {/* Botão Avançar (Primário Sólido) */}
              <button
                onClick={() => onAdvance(currentLp)}
                className="bg-[#0C3243] hover:bg-slate-900 text-white font-bold px-5 py-2 rounded-lg text-xs shadow-sm transition cursor-pointer"
              >
                Avançar
              </button>
            </div>
          </header>

          {/* ======================================================== */}
          {/* 2. CORPO DO EDITOR (PAINEL BRANCO + FAIXA CIANO + CANVAS FULL BLEED) */}
          {/* ======================================================== */}
          <div className="flex-1 flex overflow-hidden relative">
            {/* PAINEL LATERAL ESQUERDO BRANCO (300px) */}
            <div className="w-[310px] bg-white border-r border-slate-200 p-5 overflow-y-auto shrink-0 shadow-xs z-20 flex flex-col justify-between">
              {/* ABA 1: COMPONENTES ARRASTÁVEIS (12 BLOCOS) */}
              {activeTool === 'add' && (
                <div className="space-y-3">
                  <div>
                    <h3 className="font-extrabold text-sm text-[#1F2D30]">Editar Landing Page</h3>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                      Escolha o componente e arraste para o editor à direita.
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-2">
                    {componentsList.map((comp) => (
                      <div
                        key={comp.id}
                        draggable
                        onDragStart={(e) => e.dataTransfer.setData('text/plain', comp.name)}
                        onClick={() => handleAddComponent(comp.name)}
                        className="bg-white hover:bg-sky-50/60 border border-slate-200 hover:border-[#00A4B8] rounded-xl px-3 py-2 flex items-center justify-between shadow-2xs hover:shadow-xs transition cursor-grab active:cursor-grabbing group"
                        title={`Clique ou arraste para adicionar ${comp.name}`}
                      >
                        <div className="flex items-center space-x-2.5">
                          <div className="w-7 h-7 rounded-full bg-[#D7F4FA] text-[#008299] flex items-center justify-center font-bold text-xs shrink-0 group-hover:scale-105 transition">
                            {comp.icon}
                          </div>
                          <span className="font-bold text-xs text-slate-700">{comp.name}</span>
                          {comp.beta && (
                            <span className="bg-[#D7F4FA] text-[#008299] text-[9px] font-black px-1.5 py-0.5 rounded uppercase">BETA</span>
                          )}
                        </div>
                        <span className="text-slate-300 group-hover:text-slate-500 font-bold text-sm">⠿</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ABA 2: CONFIGURAÇÕES DA PÁGINA (GEAR) */}
              {activeTool === 'gear' && (
                <div className="space-y-5">
                  <h3 className="font-extrabold text-sm text-[#1F2D30]">Configurações da Página</h3>

                  <div className="space-y-3">
                    <div className="font-bold text-slate-700 flex items-center space-x-1.5 text-xs">
                      <span>📁</span>
                      <span>Informações Básicas</span>
                    </div>
                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">Largura da página</label>
                      <select
                        value={pageWidth}
                        onChange={(e) => setPageWidth(e.target.value)}
                        className="w-full border border-slate-300 rounded-lg p-2 text-xs font-medium bg-white"
                      >
                        <option value="compact">Compacta (960px)</option>
                        <option value="full">Expandir até a largura total</option>
                      </select>
                    </div>
                    <label className="flex items-center space-x-2 text-slate-600 font-medium cursor-pointer">
                      <input
                        type="checkbox"
                        checked={pageWidth === 'full'}
                        onChange={(e) => setPageWidth(e.target.checked ? 'full' : 'compact')}
                        className="rounded text-[#00A4B8]"
                      />
                      <span>Expandir até a largura total</span>
                    </label>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-slate-100">
                    <div className="font-bold text-slate-700 flex items-center space-x-1.5 text-xs">
                      <span>📁</span>
                      <span>Guias</span>
                    </div>
                    <label className="flex items-center space-x-2 text-slate-600 font-medium cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showGrids}
                        onChange={(e) => setShowGrids(e.target.checked)}
                        className="rounded text-[#00A4B8]"
                      />
                      <div>
                        <div className="font-bold text-slate-800">Mostrar Grids</div>
                        <div className="text-[10px] text-slate-400">Guia a organização da página.</div>
                      </div>
                    </label>
                  </div>

                  <div className="pt-3 border-t border-slate-100">
                    <div className="font-bold text-slate-700 mb-2">Cores do Tema</div>
                    <div className="flex items-center space-x-2">
                      {['#0C3243', '#0082c4', '#059669', '#7c3aed', '#ea580c'].map((c) => (
                        <button
                          key={c}
                          onClick={() => setCurrentLp({ ...currentLp, themeColor: c })}
                          className={`w-7 h-7 rounded-full border-2 transition ${
                            (currentLp.themeColor || '#0C3243') === c ? 'border-slate-800 scale-110 shadow-xs' : 'border-transparent'
                          }`}
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ABA 3: CAMADAS / ESTRUTURA */}
              {activeTool === 'layers' && (
                <div className="space-y-4">
                  <h3 className="font-extrabold text-sm text-[#1F2D30]">Estrutura da Página</h3>
                  <div className="space-y-1.5 font-mono text-xs text-slate-700">
                    <div className="p-2 bg-slate-50 border border-slate-200 rounded font-bold">▾ Seção 1: Cabeçalho Sincomércio</div>
                    <div className="p-2 bg-slate-50 border border-slate-200 rounded font-bold">▾ Seção 2: Hero Banner com Overlay</div>
                    <div className="pl-4 py-1 text-slate-500">├ Coluna Esquerda: Informações do Encontro</div>
                    <div className="pl-4 py-1 text-slate-500">└ Coluna Direita: Card de Inscrição Oficial</div>
                    {currentLp.addedBlocks.map((b) => (
                      <div key={b.id} className="p-2 bg-sky-50 border border-sky-200 rounded flex items-center justify-between text-[#008299] font-bold">
                        <span>+ {b.title}</span>
                        <button onClick={() => handleRemoveBlock(b.id)} className="text-red-500 hover:text-red-700">✕</button>
                      </div>
                    ))}
                    <div className="p-2 bg-slate-50 border border-slate-200 rounded font-bold">▾ Seção 3: Rodapé e Direitos</div>
                  </div>
                </div>
              )}

              {/* ABA 4: PROPRIEDADES DO ELEMENTO SELECIONADO */}
              {activeTool === 'selected' && (
                <div className="space-y-4">
                  <h3 className="font-extrabold text-sm text-[#1F2D30]">Propriedades do Elemento</h3>
                  
                  {selectedElement === 'headline' && (
                    <div className="space-y-3">
                      <div className="bg-sky-50 border border-sky-200 p-2.5 rounded-lg text-xs font-bold text-[#008299]">
                        Elemento: Título Principal (Headline)
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1 text-xs">Texto do Título</label>
                        <textarea
                          rows="4"
                          value={currentLp.headline}
                          onChange={(e) => setCurrentLp({ ...currentLp, headline: e.target.value })}
                          className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-bold focus:outline-none focus:border-[#00A4B8]"
                        />
                      </div>
                    </div>
                  )}

                  {selectedElement === 'eventTag' && (
                    <div className="space-y-3">
                      <div className="bg-sky-50 border border-sky-200 p-2.5 rounded-lg text-xs font-bold text-[#008299]">
                        Elemento: Etiqueta do Evento
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1 text-xs">Texto da Etiqueta</label>
                        <input
                          type="text"
                          value={currentLp.eventTag}
                          onChange={(e) => setCurrentLp({ ...currentLp, eventTag: e.target.value })}
                          className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-bold focus:outline-none focus:border-[#00A4B8]"
                        />
                      </div>
                    </div>
                  )}

                  {selectedElement === 'form' && (
                    <div className="space-y-3">
                      <div className="bg-sky-50 border border-sky-200 p-2.5 rounded-lg text-xs font-bold text-[#008299]">
                        Elemento: Formulário de Inscrição Oficial
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1 text-xs">Título</label>
                        <input
                          type="text"
                          value={currentLp.formTitle}
                          onChange={(e) => setCurrentLp({ ...currentLp, formTitle: e.target.value })}
                          className="w-full border border-slate-300 rounded-lg p-2 text-xs font-bold"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1 text-xs">Subtítulo</label>
                        <input
                          type="text"
                          value={currentLp.formSubtitle}
                          onChange={(e) => setCurrentLp({ ...currentLp, formSubtitle: e.target.value })}
                          className="w-full border border-slate-300 rounded-lg p-2 text-xs font-bold"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1 text-xs">Aviso de Vagas</label>
                        <input
                          type="text"
                          value={currentLp.formNotice}
                          onChange={(e) => setCurrentLp({ ...currentLp, formNotice: e.target.value })}
                          className="w-full border border-slate-300 rounded-lg p-2 text-xs font-bold"
                        />
                      </div>
                    </div>
                  )}

                  {selectedElement === 'cta' && (
                    <div className="space-y-3">
                      <div className="bg-sky-50 border border-sky-200 p-2.5 rounded-lg text-xs font-bold text-[#008299]">
                        Elemento: Botão de Chamada para Ação (CTA)
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1 text-xs">Texto do Botão</label>
                        <input
                          type="text"
                          value={currentLp.ctaText}
                          onChange={(e) => setCurrentLp({ ...currentLp, ctaText: e.target.value })}
                          className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-bold focus:outline-none focus:border-[#00A4B8]"
                        />
                      </div>
                    </div>
                  )}

                  {!selectedElement && (
                    <div className="text-center py-8 text-slate-400 text-xs">
                      <div className="text-2xl mb-2">👆</div>
                      Clique em qualquer elemento no canvas da direita para editar suas propriedades aqui!
                    </div>
                  )}
                </div>
              )}

              {/* Rodapé do painel lateral */}
              <div className="pt-4 border-t border-slate-100 text-center">
                <span className="text-[10px] text-slate-400">RD Station Marketing Builder v2.5</span>
              </div>
            </div>

            {/* FAIXA VERTICAL CIANO LATERAL DE FERRAMENTAS (42px) */}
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
            </div>

            {/* ======================================================== */}
            {/* CANVAS FULL-BLEED (COBRE TODO O RESTANTE DA JANELA 1:1 COM IMAGEM 1) */}
            {/* ======================================================== */}
            <div
              className="flex-1 overflow-y-auto overflow-x-hidden flex flex-col items-center relative"
              style={{
                backgroundColor: '#002D62',
                backgroundImage: 'radial-gradient(circle at 50% 25%, rgba(0, 71, 171, 0.95), rgba(10, 25, 47, 0.98))',
              }}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const compName = e.dataTransfer.getData('text/plain');
                if (compName) handleAddComponent(compName);
              }}
            >
              {/* Overlay com iluminação realista */}
              <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>

              {/* Grid Guides se ativado */}
              {showGrids && (
                <div className="absolute inset-0 pointer-events-none grid grid-cols-12 gap-3 opacity-20 border border-dashed border-cyan-300 z-10 px-8">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="bg-cyan-400/10 border-r border-cyan-300/30"></div>
                  ))}
                </div>
              )}

              {/* POPUP FLUTUANTE ROXO: "Crie sua primeira regra" (1:1 COM IMAGEM 1) */}
              {showRulePopup && (
                <div className="absolute top-6 right-8 z-40 bg-[#7C3AED] text-white rounded-2xl p-4 shadow-2xl w-72 animate-fadeIn border border-purple-400/30">
                  <div className="flex items-start justify-between">
                    <h4 className="font-extrabold text-xs">Crie sua primeira regra</h4>
                    <button onClick={() => setShowRulePopup(false)} className="text-white/80 hover:text-white font-bold text-sm -mt-1">✕</button>
                  </div>
                  <p className="text-[11px] text-white/90 mt-1 leading-snug">
                    Selecione a origem do público que vai ver o conteúdo personalizado.
                  </p>
                  <button
                    onClick={() => {
                      setShowRulePopup(false);
                      showToast('Painel de Regras de Conteúdo Personalizado aberto!');
                    }}
                    className="mt-3 bg-[#A3E635] hover:bg-[#bef264] text-[#1E1B4B] font-extrabold text-xs px-3.5 py-1.5 rounded-lg shadow-sm transition cursor-pointer"
                  >
                    Criar regra
                  </button>
                </div>
              )}

              {/* ÁREA DE CONTEÚDO CENTRALIZADA */}
              <div
                className={`w-full transition-all duration-300 p-8 md:p-12 flex flex-col justify-between min-h-full ${
                  device === 'mobile'
                    ? 'max-w-[375px] my-6 bg-[#002D62] rounded-3xl shadow-2xl border-4 border-slate-700'
                    : pageWidth === 'compact'
                    ? 'max-w-[1020px]'
                    : 'max-w-[1400px]'
                }`}
              >
                {/* 1. TOPO: LOGO SINCOMÉRCIO FECOMERCIOSP */}
                <div className="flex justify-center pb-8">
                  <div className="flex items-center space-x-3 text-white">
                    <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center font-black text-white text-lg">
                      S
                    </div>
                    <div>
                      <div className="font-black text-base tracking-widest uppercase">SINCOMERCIO</div>
                      <div className="text-[10px] text-cyan-200 tracking-wider">FecomercioSP REGIONAL GUARULHOS</div>
                    </div>
                  </div>
                </div>

                {/* 2. GRID 2 COLUNAS: INFORMAÇÕES DO EVENTO (ESQUERDA) + CARD DE INSCRIÇÃO (DIREITA) */}
                <div className={`grid ${device === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-12'} gap-10 items-start my-auto`}>
                  {/* COLUNA ESQUERDA: INFORMAÇÕES DO EVENTO */}
                  <div className={`${device === 'mobile' ? 'col-span-1' : 'md:col-span-7'} space-y-6 text-white`}>
                    {/* ETIQUETA DO EVENTO */}
                    <div
                      onClick={() => { setSelectedElement('eventTag'); setActiveTool('selected'); }}
                      className="inline-block bg-[#F97316] text-white font-extrabold text-xs px-3 py-1.5 rounded-md uppercase tracking-wide cursor-pointer hover:ring-2 hover:ring-white transition"
                      title="Clique para editar etiqueta"
                    >
                      {currentLp.eventTag}
                    </div>

                    {/* HEADLINE PRINCIPAL */}
                    <h1
                      onClick={() => { setSelectedElement('headline'); setActiveTool('selected'); }}
                      className="text-3xl md:text-4xl font-black leading-tight text-white cursor-pointer hover:bg-white/10 p-1.5 -ml-1.5 rounded-lg transition"
                      title="Clique para editar o título principal"
                    >
                      {currentLp.headline}
                    </h1>

                    {/* BADGE DE DATA */}
                    <div>
                      <span
                        onClick={() => { setSelectedElement('dateTime'); setActiveTool('selected'); }}
                        className="inline-block bg-[#F97316] text-white font-black text-xl px-4 py-2 rounded-lg shadow-md cursor-pointer hover:ring-2 hover:ring-white transition"
                        title="Clique para editar data"
                      >
                        {currentLp.eventDate}
                      </span>
                    </div>

                    {/* HORÁRIO E LOCALIZAÇÃO */}
                    <div
                      onClick={() => { setSelectedElement('dateTime'); setActiveTool('selected'); }}
                      className="space-y-1.5 text-xs text-slate-100 cursor-pointer hover:bg-white/10 p-2 -ml-2 rounded-lg transition"
                      title="Clique para editar horário e local"
                    >
                      <div><strong className="text-white">Horário:</strong> {currentLp.eventTime}</div>
                      <div><strong className="text-white">Local:</strong> {currentLp.eventLocation}</div>
                      <div className="text-cyan-300 font-bold">Estacionamento próprio no local!</div>
                    </div>

                    {/* CAIXA DE ALERTA EM VERMELHO */}
                    <div className="bg-[#B91C1C] text-white font-bold p-3.5 rounded-xl text-xs shadow-lg leading-snug">
                      {currentLp.eventNotice}
                    </div>

                    {/* BLOCOS DINÂMICOS ADICIONADOS PELO USUÁRIO */}
                    {currentLp.addedBlocks.map((blk) => (
                      <div
                        key={blk.id}
                        className="bg-white/10 backdrop-blur-md border border-cyan-400/40 rounded-xl p-4 text-white space-y-1 relative group"
                      >
                        <button
                          onClick={() => handleRemoveBlock(blk.id)}
                          className="absolute right-2 top-2 text-red-400 hover:text-red-600 font-bold text-xs"
                          title="Remover bloco"
                        >
                          ✕
                        </button>
                        <div className="text-xs font-bold text-cyan-300">{blk.title}</div>
                        <div className="text-[11px] text-slate-200">{blk.content}</div>
                      </div>
                    ))}
                  </div>

                  {/* COLUNA DIREITA: CARD OFICIAL DE INSCRIÇÃO (1:1 COM IMAGEM 1) */}
                  <div className={`${device === 'mobile' ? 'col-span-1' : 'md:col-span-5'}`}>
                    <div
                      onClick={() => { setSelectedElement('form'); setActiveTool('selected'); }}
                      className="bg-[#111827]/95 backdrop-blur-md border border-slate-700/60 rounded-2xl p-7 shadow-2xl space-y-4 hover:border-cyan-400/50 transition cursor-pointer"
                    >
                      {/* Topo do Form */}
                      <div className="text-center space-y-1 pb-2 border-b border-slate-800">
                        <h3 className="text-2xl font-black text-white">{currentLp.formTitle}</h3>
                        <div className="text-xs font-black text-white uppercase tracking-wider">
                          {currentLp.formSubtitle}
                        </div>
                        <div className="text-xs font-extrabold text-[#F97316]">
                          {currentLp.formNotice}
                        </div>
                      </div>

                      {/* Campos do Formulário */}
                      <div className="space-y-3 text-xs" onClick={(e) => e.stopPropagation()}>
                        <div>
                          <label className="block text-slate-300 font-bold mb-1">Nome*</label>
                          <input type="text" placeholder="Nome completo" className="w-full bg-white text-slate-900 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#00A4B8]" />
                        </div>
                        <div>
                          <label className="block text-slate-300 font-bold mb-1">Email*</label>
                          <input type="email" placeholder="seuemail@empresa.com.br" className="w-full bg-white text-slate-900 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#00A4B8]" />
                        </div>
                        <div>
                          <label className="block text-slate-300 font-bold mb-1">Empresa*</label>
                          <input type="text" placeholder="Razão Social ou Nome Fantasia" className="w-full bg-white text-slate-900 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#00A4B8]" />
                        </div>
                        <div>
                          <label className="block text-slate-300 font-bold mb-1">CNPJ</label>
                          <input type="text" placeholder="00.000.000/0000-00" className="w-full bg-white text-slate-900 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#00A4B8]" />
                        </div>
                        <div>
                          <label className="block text-slate-300 font-bold mb-1">1 + 1 = ?*</label>
                          <input type="text" placeholder="2" className="w-full bg-white text-slate-900 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#00A4B8]" />
                        </div>

                        {/* Botão de Ação Laranja Oficial */}
                        <button
                          type="button"
                          onClick={() => showToast('Simulação: Inscrição confirmada com sucesso!')}
                          className="w-full bg-[#F97316] hover:bg-orange-600 text-white font-black text-sm py-3.5 rounded-xl shadow-lg transition cursor-pointer uppercase tracking-wider mt-2"
                        >
                          {currentLp.ctaText}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. RODAPÉ DO CANVAS */}
                <div className="pt-12 pb-2 text-center text-xs text-white/50">
                  © Todos os direitos reservados.
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }'''

if __name__ == '__main__':
    code = get_lp_editor_component()
    print("LPEditor code length:", len(code))
