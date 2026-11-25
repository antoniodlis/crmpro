
    const { useState, useEffect, useRef } = React;

    const OrigamiIcon = () => (
      <svg className="w-6 h-6 text-rd-cyan shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    );

    const StarAiIcon = () => (
      <svg className="w-4 h-4 text-rd-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    );

    // ========================================================
    // COMPONENTE DEDICADO: EDITOR VISUAL DE LANDING PAGE 1:1 RD STATION
    // ========================================================
    function LPEditor({ lpItem, onBack, onSave, onAdvance, onPreview, showToast }) {
      const [editorToast, setEditorToast] = useState(null);
      const notify = (msg) => {
        setEditorToast(msg);
        if (showToast) showToast(msg);
        setTimeout(() => setEditorToast(null), 3000);
      };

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
        notify(`Componente "${compName}" adicionado à página!`);
      };

      const handleRemoveBlock = (blockId) => {
        setCurrentLp(prev => ({
          ...prev,
          addedBlocks: prev.addedBlocks.filter(b => b.id !== blockId)
        }));
        setSelectedElement(null);
        notify('Bloco removido.');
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
                <button onClick={() => notify('Desfazer (Ctrl+Z)')} className="p-1 hover:text-slate-700 font-bold" title="Desfazer">↶</button>
                <button onClick={() => notify('Refazer (Ctrl+Y)')} className="p-1 hover:text-slate-700 font-bold" title="Refazer">↷</button>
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
                      notify('Painel de Regras de Conteúdo Personalizado aberto!');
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
                          onClick={() => notify('Simulação: Inscrição confirmada com sucesso!')}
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

          {/* Toast Flutuante no Editor */}
          {editorToast && (
            <div className="fixed bottom-6 right-6 z-50 bg-[#0C3243] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center space-x-3 border border-[#00A4B8] animate-bounce">
              <span className="text-[#00C0DB] font-bold text-lg">✓</span>
              <span className="text-sm font-semibold">{editorToast}</span>
            </div>
          )}
        </div>
      );
    }

    function RDStationApp() {
      // Função de detecção de rota pela URL oficial do RD Station
      const getRouteFromUrl = () => {
        try {
          const rawPath = window.location.pathname;
          const hashPath = window.location.hash.replace('#', '');
          const path = (rawPath && rawPath !== '/' ? rawPath : hashPath) || '/';
          
          if (path.includes('/editar') || path.includes('lp-editor')) return 'lp-editor';
          if (path.includes('/landing-pages/nova') || path.includes('new-lp-page')) return 'new-lp-page';
          if (path.match(/\/landing-pages\/\d+/) || path.includes('lp-details')) return 'lp-details';
          if (path.startsWith('/landing-pages') || path.includes('lps')) return 'lps';
          
          // Mapeamento Completo das 7 URLs Oficiais do Menu Contatos
          if (path.startsWith('/leads/detalhes') || path.includes('lead-detail')) return 'lead-detail';
          if (path.startsWith('/leads/novo') || path.includes('new-lead-page')) return 'new-lead-page';
          if (path.startsWith('/leads/exportacoes') || path.includes('lead-exports-page')) return 'lead-exports-page';
          if (path.startsWith('/contact_imports/new') || path.includes('new-contact-import-page')) return 'new-contact-import-page';
          if (path.startsWith('/contact_imports') || path.includes('contact-imports-page')) return 'contact-imports-page';
          if (path.startsWith('/segmentation/new') || path.includes('segmentation-builder')) return 'segmentation-builder';
          if (path.startsWith('/segmentation') || path.includes('segmentacoes')) return 'segmentacoes';
          if (path.startsWith('/campos-personalizados/novo') || path.includes('new-custom-field-page')) return 'new-custom-field-page';
          if (path.startsWith('/campos-personalizados') || path.includes('campos')) return 'campos';
          if (path.startsWith('/lead-scoring') || path.includes('lead_scoring')) return 'lead_scoring';
          if (path.startsWith('/leads')) return 'leads';
          
          // Mapeamento Completo das Rotas de E-mail e Modelos BEE
          if (path.includes('/bee_templates') || path.includes('bee-templates') || path.includes('/email/modelos')) return 'bee-templates';
          if (path.includes('/emails/sent') || path.includes('emails-sent')) return 'emails-sent';
          if (path.startsWith('/emails') || path.startsWith('/email')) return 'emails-sent';
          if (path.startsWith('/automacao/editor') || path.startsWith('/workflows/editor') || path.includes('workflow-editor')) return 'workflow-editor';
          if (path.startsWith('/automacao') || path.startsWith('/workflows')) return 'workflows';
          if (path.startsWith('/whatsapp')) return 'whatsapp';
          if (path.startsWith('/midias-sociais') || path.includes('social')) return 'social';
          if (path.startsWith('/analise') || path.includes('analytics')) return 'analytics';
          if (path.startsWith('/crm') || path.startsWith('/vender')) return 'crm';
          if (path.startsWith('/configuracoes') || path.includes('settings')) return 'settings';
        } catch (e) {}
        return 'dashboard';
      };

      // Estado de Navegação Global sincronizado com a URL
      const [currentRoute, setCurrentRoute] = useState(getRouteFromUrl);
      // Rotas disponíveis: 'dashboard', 'leads', 'lead-detail', 'segmentacoes', 'campos', 'lead_scoring', 'workflows', 'workflow-editor', 'emails', 'whatsapp', 'lps', 'popups', 'forms', 'crm'
      
      const [activeFlyoutMenu, setActiveFlyoutMenu] = useState(null);
      const [flyoutTop, setFlyoutTop] = useState(8);
      const [arrowTop, setArrowTop] = useState(18);
      const flyoutTimeoutRef = useRef(null);

      // Estado dos Dados
      const [selectedLeadId, setSelectedLeadId] = useState('lead-1');
      const [timelineFilter, setTimelineFilter] = useState('ALL');
      
      // Estados Avançados do Módulo de Contatos (RD Station 1:1)
      
      // Estados das Páginas Dedicadas de Contatos
      const [newLeadForm, setNewLeadForm] = useState({
        email: '', name: '', mobilePhone: '', phone: '', company: '', jobTitle: '', stage: 'Lead', owner: 'Sem dono', tags: 'prospect_2026', lgpdConsent: true
      });

      const [newSegmentationForm, setNewSegmentationForm] = useState({
        name: 'Leads Qualificados - Comércio Guarulhos',
        operator: 'AND',
        category: 'dados',
        rule: 'contains',
        val: 'Diretor'
      });

      const [newCustomFieldForm, setNewCustomFieldForm] = useState({
        name: '', label: '', type: 'text', required: false
      });

      const [leadsTab, setLeadsTab] = useState('leads'); // 'leads', 'empresas', 'importacoes', 'exportacoes'
      const [selectedSegmentFilter, setSelectedSegmentFilter] = useState('todas');
      const [selectedTagFilter, setSelectedTagFilter] = useState('todas');
      const [selectedLeadScoringFilter, setSelectedLeadScoringFilter] = useState('todos');
      const [selectedLeadIds, setSelectedLeadIds] = useState([]);
      const [bulkActionsOpen, setBulkActionsOpen] = useState(false);

      const [empresas, setEmpresas] = useState([
        { id: 'emp-1', name: 'Sincomércio Guarulhos', sector: 'Serviços Sindicais', size: '51-200', phone: '(11) 2475-7575', website: 'https://sincomercioguarulhos.com.br', leadsCount: 44001, address: 'Rua Caraguatatuba, 17 - Centro, Guarulhos - SP' },
        { id: 'emp-2', name: 'BMP Utilidades Domésticas S/A', sector: 'Varejo e Comércio', size: '201-1000', phone: '(11) 2440-1000', website: 'https://bmputilidades.com.br', leadsCount: 42, address: 'Av. Monteiro Lobato, 1200 - Guarulhos - SP' },
        { id: 'emp-3', name: 'Contabilidade Botelho & Associados', sector: 'Jurídico e Contábil', size: '26-50', phone: '(11) 2468-3000', website: 'https://botelhocontabil.com.br', leadsCount: 18, address: 'Rua Capitão Gabriel, 350 - Centro - Guarulhos - SP' },
        { id: 'emp-4', name: 'Controller Administradora de Condomínios Ltda', sector: 'Imóveis e Construção', size: '51-200', phone: '(11) 2414-5500', website: 'https://controllercondominios.com.br', leadsCount: 29, address: 'Rua Felício Marcondes, 412 - Guarulhos - SP' },
        { id: 'emp-5', name: 'Guarulhos Logística e Cargas Ltda', sector: 'Transporte e Logística', size: '201-1000', phone: '(11) 2423-8800', website: 'https://guarulhoslog.com.br', leadsCount: 65, address: 'Rodovia Presidente Dutra, km 220 - Guarulhos - SP' },
        { id: 'emp-6', name: 'Ramos Indústria de Alimentos', sector: 'Indústria Geral', size: '500+', phone: '(11) 2431-9000', website: 'https://industriaramos.com.br', leadsCount: 14, address: 'Cumbica - Guarulhos - SP' },
        { id: 'emp-7', name: 'Duarte Engenharia & Segurança do Trabalho', sector: 'Consultoria', size: '11-25', phone: '(11) 2455-4040', website: 'https://segurancaduarte.com.br', leadsCount: 8, address: 'Vila Augusta - Guarulhos - SP' }
      ]);
      const [empresaSearch, setEmpresaSearch] = useState('');
      const [newEmpresaForm, setNewEmpresaForm] = useState({
        name: '', email: '', phone: '', website: '', sector: 'Varejo e Comércio', size: '11-25', address: ''
      });

      const [importHistory, setImportHistory] = useState([
        { id: 'imp-1', name: 'Importacao_Associados_Comercio_Varejo_2026.csv', date: '16/11/2026 18:30 (GMT-03:00)', user: 'comunicacao@sincomercioguarulhos.com.br', tag: 'associados_comercio_2026', updated: 320, invalid: 4, added: 1250, status: 'IMPORTADA' },
        { id: 'imp-2', name: 'Participantes_2_Encontro_Contadores.xlsx', date: '12/11/2026 14:15 (GMT-03:00)', user: 'suporte@sincomercioguarulhos.com.br', tag: 'encontro_contabilidade_2026', updated: 140, invalid: 1, added: 410, status: 'IMPORTADA' },
        { id: 'imp-3', name: 'Mailing_Empresas_Seguranca_NR1.csv', date: '05/10/2026 10:20 (GMT-03:00)', user: 'comunicacao@sincomercioguarulhos.com.br', tag: 'mailing_nr1_empresas', updated: 85, invalid: 12, added: 890, status: 'IMPORTADA' }
      ]);

      const [exportHistory, setExportHistory] = useState([
        { id: 'exp-1', name: 'Exportação - Base Geral de Leads Ativos', origin: 'Base de Leads', date: '17/11/2026 15:45 (GMT-03:00)', user: 'comunicacao@sincomercioguarulhos.com.br', recipient: 'diretoria@sincomercioguarulhos.com.br', count: 44001, fieldsCount: 24, status: 'Concluída' },
        { id: 'exp-2', name: 'Exportação - Segmentação Oportunidades Quentes', origin: 'Segmentações', date: '15/11/2026 09:12 (GMT-03:00)', user: 'suporte@sincomercioguarulhos.com.br', recipient: 'comercial@sincomercioguarulhos.com.br', count: 2150, fieldsCount: 16, status: 'Concluída' },
        { id: 'exp-3', name: 'Exportação - Inscritos Encontro de Contabilidade', origin: 'Landing Pages', date: '14/11/2026 17:30 (GMT-03:00)', user: 'comunicacao@sincomercioguarulhos.com.br', recipient: 'eventos@sincomercioguarulhos.com.br', count: 59, fieldsCount: 12, status: 'Concluída' }
      ]);

      const [leadsSearch, setLeadsSearch] = useState('');
      const [emailsSearch, setEmailsSearch] = useState('');
      const [workflowsSearch, setWorkflowsSearch] = useState('');
      const [lpsSearch, setLpsSearch] = useState('');
      const [emailsTab, setEmailsTab] = useState('enviados');
      const [leadsSort, setLeadsSort] = useState('recentes');
      const [leadScoringTab, setLeadScoringTab] = useState('interesse'); // 'perfil', 'interesse'

      // Modais
      const [modalOpen, setModalOpen] = useState(null); 
      // 'new-lead', 'new-email', 'new-deal', 'new-workflow', 'new-lp', 'new-form', 'new-popup', 'new-segment', 'new-whatsapp', 'ai-copilot', 'products-menu', 'notifications', 'account-menu', 'lead-edit', 'add-tag', 'mark-sale'
      
      const [toastMessage, setToastMessage] = useState(null);

      // Editor de Fluxos
      const [editorTab, setEditorTab] = useState('editor');
      const [selectedNodeId, setSelectedNodeId] = useState(null);
      const [insertIndex, setInsertIndex] = useState(null);
      const [drawerOpen, setDrawerOpen] = useState(null);
      const [zoomLevel, setZoomLevel] = useState(100);

      // Dados da Conta
      const [accountName, setAccountName] = useState('www.sincomercioguarulhos.com.br');
      const [leadsCount, setLeadsCount] = useState(44001);

      // Campos Personalizados
      const [customFields, setCustomFields] = useState([
        { id: 'cf-1', label: 'Cargo', identifier: 'cargo', type: 'Texto', isRequired: false, origin: 'Padrão RD' },
        { id: 'cf-2', label: 'Empresa', identifier: 'empresa', type: 'Texto', isRequired: true, origin: 'Padrão RD' },
        { id: 'cf-3', label: 'Segmento de Atuação', identifier: 'segmento_atuacao', type: 'Seleção Única', isRequired: false, origin: 'Personalizado', options: 'Varejo, Indústria, Serviços, Contabilidade, Logística' },
        { id: 'cf-4', label: 'Número de Funcionários', identifier: 'num_funcionarios', type: 'Número', isRequired: false, origin: 'Personalizado' },
        { id: 'cf-5', label: 'Faturamento Anual', identifier: 'faturamento_anual', type: 'Seleção Única', isRequired: false, origin: 'Personalizado', options: 'Até R$ 360 mil, De R$ 360 mil a R$ 4,8 mi, Acima de R$ 4,8 mi' },
        { id: 'cf-6', label: 'Aceite LGPD e Termos', identifier: 'consentimento_lgpd', type: 'Booleano (Sim/Não)', isRequired: true, origin: 'Padrão RD' },
        { id: 'cf-7', label: 'Decisor de Compra', identifier: 'decisor_compra', type: 'Booleano (Sim/Não)', isRequired: false, origin: 'Personalizado' },
      ]);
      const [customFieldsSearch, setCustomFieldsSearch] = useState('');
      const [newFieldForm, setNewFieldForm] = useState({ label: '', type: 'Texto', isRequired: false, options: '' });

      // Grupos de Atividade do Lead Scoring (Exatamente como no RD Station oficial)
      const [interestGroups, setInterestGroups] = useState([
        { id: 'ig-1', name: 'Conversões Topo de Funil', points: 15, icon: '📄', count: 12 },
        { id: 'ig-2', name: 'Páginas Meio de Funil', points: 10, icon: '⚓', count: 8 },
        { id: 'ig-3', name: 'Páginas Topo de Funil', points: 5, icon: '⚓', count: 24 },
        { id: 'ig-4', name: 'Conversões Meio de Funil', points: 25, icon: '📄', count: 6 },
      ]);
      const [newScoringGroupForm, setNewScoringGroupForm] = useState({ name: '', points: 20 });
      const [editingGroup, setEditingGroup] = useState(null);

      // Estados de Mídias Sociais, Análise e Configurações
      const [socialTab, setSocialTab] = useState('calendar'); // 'calendar', 'new_post'
      const [newPostText, setNewPostText] = useState('🎉 Novidades no Sincomércio Guarulhos! Confira os novos benefícios corporativos, homologações e convenções para 2026. Clique no link da bio e saiba mais! 🚀💼');
      const [newPostNetworks, setNewPostNetworks] = useState({ instagram: true, facebook: true, linkedin: true });
      const [socialPosts, setSocialPosts] = useState([
        { id: 'sp-1', network: 'Instagram', date: 'Hoje às 14:00', status: 'Publicado', caption: 'Assembleia Geral 2026 - Convocação Oficial', engagement: '142 curtidas · 18 comentários' },
        { id: 'sp-2', network: 'LinkedIn', date: 'Amanhã às 10:00', status: 'Agendado', caption: 'Curso NR-1 de Segurança do Trabalho com certificação', engagement: 'Agendado' },
        { id: 'sp-3', network: 'Facebook', date: '20/11/2026 às 16:30', status: 'Agendado', caption: 'Adesão aos Benefícios Odontológicos e Telemedicina', engagement: 'Agendado' },
      ]);
      const [analyticsPeriod, setAnalyticsPeriod] = useState('Novembro 2026');
      const [analyticsViewType, setAnalyticsViewType] = useState('linha'); // 'linha', 'barra'
      const [settingsTab, setSettingsTab] = useState('geral'); // 'geral', 'usuarios', 'dominios', 'integracoes'
      const [teamUsers, setTeamUsers] = useState([
        { id: 'u-1', name: 'Gestor Sincomércio', email: 'contato@sincomercioguarulhos.com.br', role: 'Administrador Geral', status: 'Ativo' },
        { id: 'u-2', name: 'Consultor Comercial', email: 'vendas@sincomercioguarulhos.com.br', role: 'Vendedor / CRM', status: 'Ativo' },
        { id: 'u-3', name: 'Coordenação de Marketing', email: 'comunicacao@sincomercioguarulhos.com.br', role: 'Marketing', status: 'Ativo' },
      ]);
      const [newUserModal, setNewUserModal] = useState(false);
      const [newUserForm, setNewUserForm] = useState({ name: '', email: '', role: 'Marketing' });

      // Estado do Dashboard Oficial RD Station Marketing (1:1)
      const [dashboardPeriod, setDashboardPeriod] = useState('novembro 2026');
      const [showPeriodPicker, setShowPeriodPicker] = useState(false);
      const [activeFunnelStage, setActiveFunnelStage] = useState('leads'); // 'visitantes', 'leads', 'leadsQualificados', 'oportunidades', 'vendas'
      const [funnelDrawer, setFunnelDrawer] = useState(null); // 'etapas', 'metas', null
      const [funnelStagesConfig, setFunnelStagesConfig] = useState({
        visitantes: true,
        leads: true,
        leadsQualificados: false,
        oportunidades: false,
        vendas: false,
      });
      const [funnelGoals, setFunnelGoals] = useState({
        visitantes: 250,
        leads: 100,
        leadsQualificados: 40,
        oportunidades: 15,
        vendas: 5,
      });

      // Estado de Importação de Leads
      const [importStep, setImportStep] = useState(1);
      const [importSelectedFile, setImportSelectedFile] = useState('leads_contatos_guarulhos_2026.csv');
      const [importAutoTag, setImportAutoTag] = useState('importacao-lote-2026');
      const [importLgpdConsent, setImportLgpdConsent] = useState(true);

      // Formulários Temporários
      const [newEmailForm, setNewEmailForm] = useState({ name: '', subject: '', fromName: 'Sincomércio Guarulhos', fromEmail: 'comunicacao@sincomercioguarulhos.com.br', template: 'single_column', isSmart: true });
      const [newWfForm, setNewWfForm] = useState({ name: '', triggerType: 'converteram_evento', triggerEvent: 'reuniao-de-alinhamento-de-expectativas-negociacoes-database-2026-2027' });
      const [newDealForm, setNewDealForm] = useState({ lead: '', company: '', value: 3500, stage: 'pesquisa', stars: 3 });
      const [newLpForm, setNewLpForm] = useState({ title: '', category: 'Geração de Leads', slug: '' });
      const [newFormForm, setNewFormForm] = useState({ title: '', buttonText: 'Quero Receber' });
      const [newSegmentForm, setNewSegmentForm] = useState({ title: '', conditionType: 'tag', conditionValue: 'tomador-decisao' });
      const [newWfName, setNewWfName] = useState('');
      const [saleValue, setSaleValue] = useState(2500);
      const [newTagInput, setNewTagInput] = useState('');

      // Base de Leads
      const [leads, setLeads] = useState([
        {
          id: 'lead-1',
          name: 'Silas Ferreira da Silva',
          email: 'silas.ferreira@lojasmel.com',
          phone: '+55 (11) 96204-4296',
          company: 'BMP Utilidades Domésticas S/A',
          jobTitle: 'Consultor RH',
          stage: 'Lead',
          owner: 'Sem dono',
          profile: 'D',
          score: 10,
          conversions: 6,
          lastConversion: '17/11/2026 às 00:58',
          lastEvent: 'reuniao-de-alinhamento-de-expectativas-negociacoes-database-2026-2027',
          tags: ['encontrocontabilidades', 'varejo-sp', 'convenio-2026'],
          lgpdConsent: true,
          notes: 'Interessado em convenção coletiva e suporte odontológico.',
          timeline: [
            { id: 't1', type: 'conversion', title: 'Converteu no evento: Curso NR-1', date: 'Hoje às 00:58', desc: 'Origem: Tráfego Direto' },
            { id: 't2', type: 'email', title: 'Abriu o email: Duplicado de Assembleia Geral 11/11', date: '12/11/2026 às 11:15', desc: 'Campanha de Envio Inteligente' },
            { id: 't3', type: 'visit', title: 'Visitou a página: Telemedicina e Benefícios', date: '10/11/2026 às 14:22', desc: 'Visualizou 3 páginas na sessão' },
            { id: 't4', type: 'property', title: 'Propriedade alterada: Cargo atualizado para Consultor RH', date: '05/11/2026 às 09:30', desc: 'Atualização via formulário' }
          ]
        },
        {
          id: 'lead-2',
          name: 'Ana Paula Botelho',
          email: 'ana.botelho@contabilsp.com.br',
          phone: '+55 (11) 98765-4321',
          company: 'Contabilidade Botelho & Associados',
          jobTitle: 'Diretora Financeira',
          stage: 'Oportunidade',
          owner: 'Consultor de Vendas',
          profile: 'A',
          score: 85,
          conversions: 12,
          lastConversion: '16/11/2026 às 16:31',
          lastEvent: 'encontrocontabilidades-sp-2026',
          tags: ['encontrocontabilidades', 'tomador-decisao', 'alta-prioridade'],
          lgpdConsent: true,
          notes: 'Pediu proposta comercial para 45 funcionários.',
          timeline: [
            { id: 't21', type: 'conversion', title: 'Converteu no formulário: Encontro Contabilidades', date: '16/11/2026 às 16:31', desc: 'Origem: Email Marketing' },
            { id: 't22', type: 'email', title: 'Clicou no link da proposta comercial', date: '16/11/2026 às 16:35', desc: 'Link: /proposta-sindical' }
          ]
        },
        {
          id: 'lead-3',
          name: 'Aline Dias Menandro Hashioko',
          email: 'aline.dias@controllercondominios.com.br',
          phone: '+55 (11) 97123-5544',
          company: 'Controller Administradora de Condominios Ltda',
          jobTitle: 'Gerente Administrativa',
          stage: 'Lead',
          owner: 'Sem dono',
          profile: 'D',
          score: 15,
          conversions: 1,
          lastConversion: '16/11/2026 às 15:12',
          lastEvent: 'encontrocontabilidades',
          tags: ['encontrocontabilidades'],
          lgpdConsent: true,
          notes: '',
          timeline: [
            { id: 't31', type: 'conversion', title: 'Converteu no evento: encontrocontabilidades', date: '16/11/2026 às 15:12', desc: 'Origem: Instagram Ads' }
          ]
        },
        {
          id: 'lead-4',
          name: 'Daniela Beatriz Souza',
          email: 'daniela.souza@guarulhoslog.com.br',
          phone: '+55 (11) 96543-2198',
          company: 'Guarulhos Logística e Cargas',
          jobTitle: 'Supervisora de Operações',
          stage: 'Cliente',
          owner: 'Consultor de Vendas',
          profile: 'B',
          score: 95,
          conversions: 8,
          lastConversion: '16/11/2026 às 14:00',
          lastEvent: 'adesao-beneficios-2026',
          tags: ['cliente-ativo', 'logistica'],
          lgpdConsent: true,
          notes: 'Contrato fechado com sucesso!',
          timeline: [
            { id: 't41', type: 'conversion', title: 'Venda Fechada: Adesão Completa', date: '16/11/2026 às 14:00', desc: 'Valor: R$ 4.800,00' }
          ]
        },
        {
          id: 'lead-5',
          name: 'Claudinei Santos',
          email: 'claudinei.santos@comercialsp.com.br',
          phone: '+55 (11) 94433-2211',
          company: 'Comercial Silva & Santos',
          jobTitle: '-',
          stage: 'Lead',
          owner: 'Sem dono',
          profile: 'C',
          score: 20,
          conversions: 2,
          lastConversion: '16/11/2026 às 12:45',
          lastEvent: 'adesao-beneficios-2026',
          tags: ['adesao-beneficios-2026'],
          lgpdConsent: true,
          notes: '',
          timeline: [
            { id: 't51', type: 'conversion', title: 'Converteu no evento: adesao-beneficios-2026', date: '16/11/2026 às 12:45', desc: 'Origem: Busca Orgânica' }
          ]
        },
        {
          id: 'lead-6',
          name: 'MICHELLY SANTOS',
          email: 'michelly.santos@rhbrasil.com.br',
          phone: '+55 (11) 93322-1100',
          company: 'RH Brasil Assessoria Empresarial',
          jobTitle: '-',
          stage: 'Lead',
          owner: 'Sem dono',
          profile: 'B',
          score: 35,
          conversions: 3,
          lastConversion: '16/11/2026 às 11:30',
          lastEvent: 'curso-relacoes-trabalhistas',
          tags: ['curso-relacoes-trabalhistas'],
          lgpdConsent: true,
          notes: '',
          timeline: [
            { id: 't61', type: 'conversion', title: 'Converteu no formulário: curso-relacoes-trabalhistas', date: '16/11/2026 às 11:30', desc: 'Origem: Campanha de Email' }
          ]
        }
      ]);

      // Landing Pages Oficiais do RD Station
      const [landingPages, setLandingPages] = useState([
        {
          id: 'lp-tele-copia',
          title: 'Telemedicina e Benefícios para Empresas (Cópia)',
          slug: 'telemedicina-beneficios-2026-copia',
          subdomain: 'conteudo.sincomercioguarulhos.com.br',
          visitors: 0,
          conversions: 0,
          rate: '0,00%',
          trendVisitors: 'up',
          trendLeads: 'up',
          status: 'Publicada',
          date: '17/11/2026 14:00 · (GMT -03:00)',
          themeColor: '#002238',
          eventTag: 'BENEFÍCIOS CORPORATIVOS',
          headline: 'Garanta telemedicina de qualidade com condições exclusivas para seus colaboradores',
          eventDate: 'Atendimento Imediato',
          eventTime: '24h',
          eventLocation: 'Plataforma Online Sincomércio',
          eventNotice: 'Válido para todas as empresas do comércio de Guarulhos e região.',
          ctaText: 'Solicitar Atendimento Sindical',
          formTitle: 'Solicite uma proposta',
          formSubtitle: 'CONDIÇÕES ESPECIAIS',
          formNotice: 'Atendimento em até 2 horas',
          channels: [],
          leadsList: [],
          addedBlocks: []
        },
        {
          id: 'lp-tele',
          title: 'Telemedicina e Benefícios para Empresas',
          slug: 'telemedicina-beneficios-2026',
          subdomain: 'conteudo.sincomercioguarulhos.com.br',
          visitors: 1420,
          conversions: 58,
          rate: '4,08%',
          trendVisitors: 'up',
          trendLeads: 'up',
          status: 'Publicada',
          date: '11/09/2026 14:20 · (GMT -03:00)',
          themeColor: '#002238',
          eventTag: 'BENEFÍCIOS CORPORATIVOS',
          headline: 'Garanta telemedicina de qualidade com condições exclusivas para seus colaboradores',
          eventDate: 'Atendimento Imediato',
          eventTime: '24h',
          eventLocation: 'Plataforma Online Sincomércio',
          eventNotice: 'Válido para todas as empresas do comércio de Guarulhos e região.',
          ctaText: 'Solicitar Atendimento Sindical',
          formTitle: 'Solicite uma proposta',
          formSubtitle: 'CONDIÇÕES ESPECIAIS',
          formNotice: 'Atendimento em até 2 horas',
          channels: [
            { name: 'Tráfego Direto', desc: 'Endereço inserido diretamente no navegador', visitors: 820, leads: 32, rate: '3,9%' },
            { name: 'Email', desc: 'Links em campanhas de email marketing', visitors: 350, leads: 18, rate: '5,1%' },
            { name: 'Mídia Paga', desc: 'Anúncios pagos no Google Ads e Meta Ads', visitors: 250, leads: 8, rate: '3,2%' }
          ],
          leadsList: [
            { name: 'Carlos Eduardo Ramos', email: 'carlos.rh@industriaramos.com.br', company: 'Ramos Indústria de Alimentos', date: '16/11/2026 às 11:20' }
          ],
          addedBlocks: []
        },
        {
          id: 'lp-nr1',
          title: 'Curso e Certificação NR-1 Segurança do Trabalho',
          slug: 'curso-nr1-seguranca',
          subdomain: 'conteudo.sincomercioguarulhos.com.br',
          visitors: 890,
          conversions: 66,
          rate: '7,41%',
          trendVisitors: 'up',
          trendLeads: 'up',
          status: 'Publicada',
          date: '07/04/2025 10:15 · (GMT -03:00)',
          themeColor: '#0082c4',
          eventTag: 'CURSO PRESENCIAL & ONLINE',
          headline: 'Certificação Oficial NR-1 para Empresas de Guarulhos e Região',
          eventDate: '25/11/2026',
          eventTime: '09h00',
          eventLocation: 'Auditório Principal Sincomércio',
          eventNotice: 'Certificado oficial válido em todo o território nacional.',
          ctaText: 'Garantir Vaga no Curso',
          formTitle: 'Inscreva-se no Treinamento',
          formSubtitle: 'TURMA COM VAGAS LIMITADAS',
          formNotice: 'Inscrições abertas',
          channels: [],
          leadsList: [],
          addedBlocks: []
        },
        {
          id: 'lp-convencao',
          title: 'Adesão Convenção Coletiva e Tabela Salarial',
          slug: 'convencao-coletiva-salarial',
          subdomain: 'conteudo.sincomercioguarulhos.com.br',
          visitors: 2150,
          conversions: 112,
          rate: '5,20%',
          trendVisitors: 'down',
          trendLeads: 'up',
          status: 'Publicada',
          date: '15/01/2026 16:45 · (GMT -03:00)',
          themeColor: '#059669',
          eventTag: 'HOMOLOGAÇÃO 2026/2027',
          headline: 'Convenção Coletiva Homologada e Tabela de Pisos Atualizada',
          eventDate: 'Vigência 2026',
          eventTime: 'Horário Comercial',
          eventLocation: 'Departamento Jurídico Sindical',
          eventNotice: 'Acesso imediato para empresas associadas e contabilidades.',
          ctaText: 'Baixar Tabela Salarial',
          formTitle: 'Baixar documento oficial',
          formSubtitle: 'DOCUMENTO OFICIAL',
          formNotice: 'Download instantâneo',
          channels: [],
          leadsList: [],
          addedBlocks: []
        },
        {
          id: 'lp-escola',
          title: 'Inscrição Escola de Negócios Sindical',
          slug: 'escola-negocios-inscricoes',
          subdomain: 'conteudo.sincomercioguarulhos.com.br',
          visitors: 420,
          conversions: 7,
          rate: '1,66%',
          trendVisitors: 'down',
          trendLeads: 'down',
          status: 'Rascunho',
          date: '26/11/2024 11:00 · (GMT -03:00)',
          themeColor: '#7c3aed',
          eventTag: 'EDUCAÇÃO EMPREENDEDORA',
          headline: 'Acelere o crescimento do seu negócio com nossos especialistas',
          eventDate: 'Em breve',
          eventTime: 'A definir',
          eventLocation: 'Sincomércio Guarulhos',
          eventNotice: 'Aguardando publicação oficial da grade curricular.',
          ctaText: 'Fazer Pré-Inscrição',
          formTitle: 'Pré-inscrição gratuita',
          formSubtitle: 'LISTA DE ESPERA',
          formNotice: 'Receba o aviso em primeira mão',
          channels: [],
          leadsList: [],
          addedBlocks: []
        },
        {
          id: 'lp-encontro',
          title: 'encontro contabildades',
          slug: 'encontrocontabilidades',
          subdomain: 'conteudo.sincomercioguarulhos.com.br',
          visitors: 110,
          conversions: 59,
          rate: '54%',
          trendVisitors: 'up',
          trendLeads: 'up',
          status: 'Publicada',
          date: '12/11/2026 15:00 · (GMT -03:00)',
          themeColor: '#002D62',
          eventTag: '2° ENCONTRO DE CONTADORES',
          headline: 'Orientações sobre jornada de trabalho 5x2 no comércio varejista',
          eventDate: '17/11/2026',
          eventTime: '14h00',
          eventLocation: 'Rua Caraguatatuba n°17 Centro - Guarulhos (Estacionamento próprio no local!)',
          eventNotice: 'A participação será confirmada por e-mail, no dia 16/11/2026 (segunda-feira).',
          ctaText: 'FAZER INSCRIÇÃO',
          formTitle: 'Faça sua inscrição!',
          formSubtitle: 'VAGAS LIMITADAS',
          formNotice: 'Somente 40 vagas',
          channels: [],
          leadsList: [],
          addedBlocks: []
        }
      ]);

      // Estados de Filtro e Visualização de Landing Pages
      const [lpConversionFilter, setLpConversionFilter] = useState('30days');
      const [lpStatusTab, setLpStatusTab] = useState('todas');
      const [lpSearchQuery, setLpSearchQuery] = useState('');
      const [lpDomainFilter, setLpDomainFilter] = useState('todos');
      const [activeLpMenuId, setActiveLpMenuId] = useState(null);
      const [showGa4Banner, setShowGa4Banner] = useState(true);
      const [activeHeaderMenu, setActiveHeaderMenu] = useState(false);
      const [lpDatePickerOpen, setLpDatePickerOpen] = useState(false);

      // Estados da Tela de Detalhes da Landing Page (/lp-details)
      const [lpDetailsTab, setLpDetailsTab] = useState('dados_consolidados');
      const [lpDetailsChartType, setLpDetailsChartType] = useState('bar');
      const [lpDrawerOpen, setLpDrawerOpen] = useState(null);

      // Estados do Editor Visual de Landing Page (/lp-editor)
      const [selectedLp, setSelectedLp] = useState(null);
      const [lpEditorDevice, setLpEditorDevice] = useState('desktop');
      const [lpEditorActiveTool, setLpEditorActiveTool] = useState('gear');
      const [lpEditorWidth, setLpEditorWidth] = useState('compact');
      const [lpEditorShowGrids, setLpEditorShowGrids] = useState(false);
      const [lpEditorSelectedElement, setLpEditorSelectedElement] = useState('headline');
      const [lpTemplateCategory, setLpTemplateCategory] = useState('todas');
      const [lpTemplateSearch, setLpTemplateSearch] = useState('');

      // Catálogo de Modelos Oficiais de Landing Pages do RD Station
      const lpTemplatesCatalog = [
        {
          id: 'tpl-1',
          name: 'Inscrição para Cursos e Treinamentos Sindicais',
          category: 'eventos',
          badge: 'Mais Utilizado',
          color: '#002238',
          headline: 'Capacite sua equipe com certificações exclusivas de Segurança e Gestão',
          cta: 'Garantir Minha Vaga Gratuita',
          desc: 'Layout otimizado para inscrição rápida com formulário direto de 3 campos.'
        },
        {
          id: 'tpl-2',
          name: 'Adesão aos Benefícios e Convênios Empresariais',
          category: 'venda',
          badge: 'Alta Conversão',
          color: '#0082c4',
          headline: 'Reduza custos com planos de saúde, telemedicina e parcerias sindicais',
          cta: 'Solicitar Tabela de Convênios',
          desc: 'Template de vendas focado em benefícios empresariais e conversão B2B.'
        },
        {
          id: 'tpl-3',
          name: 'Download do Guia Trabalhista e Tabela Salarial 2026',
          category: 'leads',
          badge: 'Geração de Leads',
          color: '#059669',
          headline: 'Tenha em mãos todos os pisos e homologações da Convenção Coletiva',
          cta: 'Baixar Guia em PDF',
          desc: 'Página de captura clássica com entrega imediata de e-book ou documento.'
        },
        {
          id: 'tpl-4',
          name: 'Webinar e Encontro com Especialistas Jurídicos',
          category: 'eventos',
          badge: 'Ao Vivo',
          color: '#7c3aed',
          headline: 'Tire suas dúvidas ao vivo com advogados trabalhistas do Sincomércio',
          cta: 'Inscrever-se no Webinar',
          desc: 'Estrutura com cronômetro regressivo, palestrantes e formulário de inscrição.'
        },
        {
          id: 'tpl-5',
          name: 'Diagnóstico Tributário e Consultoria Gratuita',
          category: 'venda',
          badge: 'Consultoria B2B',
          color: '#ea580c',
          headline: 'Descubra oportunidades de recuperação fiscal para sua empresa',
          cta: 'Agendar Diagnóstico Gratuito',
          desc: 'Formulário qualificador para agendamento de reuniões comerciais.'
        }
      ];

      // Formulários
      const [formsList, setFormsList] = useState([
        { id: 'form-1', title: 'Formulário de Contato Comercial Site', conversions: 340, fieldsCount: 5, date: '10/05/2025' },
        { id: 'form-2', title: 'Inscrição Rápida WhatsApp Leads', conversions: 890, fieldsCount: 3, date: '14/08/2025' },
        { id: 'form-3', title: 'Pesquisa Salarial e Benefícios 2026', conversions: 154, fieldsCount: 6, date: '02/10/2026' },
      ]);

      // Pop-ups
      const [popupsList, setPopupsList] = useState([
        { id: 'pop-1', title: 'Pop-up de Saída: E-book Guia NR-1', trigger: 'Intenção de Saída', views: 4200, conversions: 210, status: 'Ativo' },
        { id: 'pop-2', title: 'Pop-up Rolagem: Suporte WhatsApp Jurídico', trigger: '50% da Rolagem', views: 3100, conversions: 145, status: 'Ativo' },
      ]);

      // Segmentações de Leads
      const [segmentations, setSegmentations] = useState([
        { id: 'seg-1', title: 'Leads Quentes - Decisores RH & Diretores', count: 1420, criteria: 'Cargo contém "RH" ou "Diretor" AND Score > 50' },
        { id: 'seg-2', title: 'Contabilidades de Guarulhos e SP', count: 3850, criteria: 'Empresa contém "Contabilidade" OU Tag "encontrocontabilidades"' },
        { id: 'seg-3', title: 'Inscritos no Curso NR-1', count: 66, criteria: 'Converteu no evento "Curso NR-1"' },
        { id: 'seg-4', title: 'Leads Inativos há mais de 60 dias', count: 12400, criteria: 'Última conversão > 60 dias atrás' },
      ]);

      // Lead Scoring Matriz
      const [leadScoringRules, setLeadScoringRules] = useState({
        profile: [
          { field: 'Cargo', value: 'Diretor, CEO, Sócio, Presidente', stars: 5, profile: 'A' },
          { field: 'Cargo', value: 'Gerente, Coordenador, Supervisor', stars: 4, profile: 'B' },
          { field: 'Cargo', value: 'Analista, Especialista, Consultor', stars: 3, profile: 'C' },
          { field: 'Cargo', value: 'Assistente, Estagiário, Outros', stars: 1, profile: 'D' },
        ],
        interest: [
          { action: 'Abriu email de campanha', points: 15 },
          { action: 'Clicou em link no email', points: 25 },
          { action: 'Converteu em Landing Page de Produto/Serviço', points: 50 },
          { action: 'Visitou a página de Benefícios e Preços', points: 30 },
          { action: 'Respondeu mensagem no WhatsApp', points: 40 },
        ]
      });

      // WhatsApp Campanhas
      const [whatsappCampaigns, setWhatsappCampaigns] = useState([
        { id: 'wpp-1', title: 'Aviso Importante: Convenção Coletiva Aprovada', template: 'aviso_convencao_2026', sent: 3420, delivered: '99,1%', read: '84,5%', date: '14/11/2026' },
        { id: 'wpp-2', title: 'Lembrete de Inscrição Curso NR-1', template: 'lembrete_nr1_vagas', sent: 1250, delivered: '98,7%', read: '79,2%', date: '05/11/2026' },
      ]);

      // Fluxos de Automação Reais
      const [workflows, setWorkflows] = useState([
        { id: 'wf-1', name: 'confirmação', status: 'ATIVO', leadsCount: 24, createdDate: '11/06/2024 11:42', updatedDate: '09/06/2026 11:26' },
        { id: 'wf-2', name: 'Curso NR-1', status: 'ATIVO', leadsCount: 66, createdDate: '07/04/2025 10:35', updatedDate: '07/04/2025 10:35' },
        { id: 'wf-3', name: 'Curso PLR', status: 'ATIVO', leadsCount: 75, createdDate: '27/01/2025 12:10', updatedDate: '27/01/2025 12:10' },
        { id: 'wf-4', name: 'teste juridico', status: 'ATIVO', leadsCount: 2, createdDate: '13/01/2025 14:12', updatedDate: '13/01/2025 14:12' },
        { id: 'wf-5', name: 'REPIS - REGIME ESPECIAL DE PISO SALARIAL', status: 'ATIVO', leadsCount: 23, createdDate: '07/01/2025 15:13', updatedDate: '07/01/2025 15:13' },
        { id: 'wf-6', name: 'Escola de negócios', status: 'ATIVO', leadsCount: 7, createdDate: '26/11/2024 09:08', updatedDate: '26/11/2024 09:08' },
      ]);

      // Estrutura do Workflow Ativo no Canvas
      const [activeWorkflow, setActiveWorkflow] = useState({
        id: 'wf-1',
        name: 'confirmação',
        status: 'ATIVO',
        nodes: [
          {
            id: 'node-trigger',
            type: 'TRIGGER',
            title: 'Devem percorrer o fluxo',
            badge: 'Leads que vão atender aos critérios',
            criteriaLabel: 'converteram no evento',
            criteriaValue: 'reuniao-de-alinhamento-de-expectativas-negociacoes-database-2026-2027',
          },
          {
            id: 'node-delay-1',
            type: 'WTDEL',
            title: 'Espera',
            icon: '⏱',
            iconColor: 'bg-amber-500',
            config: { days: 0, hours: 0, minutes: 1, considerWeekends: true },
            display: '0 dia(s), 0 hora(s) e 1 minuto(s)'
          },
          {
            id: 'node-email-1',
            type: 'SDEMA',
            title: 'Enviar E-mail',
            icon: '✉',
            iconColor: 'bg-purple-600',
            config: { emailTitle: 'REUNIÃO DE ALINHAMENTO DE EXPECTATIVAS DATA-BASE...' },
            display: 'REUNIÃO DE ALINHAMENTO DE EXPECTATIVAS DATA-BASE...'
          }
        ]
      });

      // Email Marketing
      const [emailTab, setEmailTab] = useState('enviados'); // 'enviados', 'rascunhos', 'agendados', 'modelos'
      const [emailSearchQuery, setEmailSearchQuery] = useState('');
      const [emailPeriodFilter, setEmailPeriodFilter] = useState('all');
      const [emailSortOrder, setEmailSortOrder] = useState('desc');
      const [activeEmailMenuId, setActiveEmailMenuId] = useState(null);
      const [previewEmailItem, setPreviewEmailItem] = useState(null);
      const [previewTemplateItem, setPreviewTemplateItem] = useState(null);
      const [previewDevice, setPreviewDevice] = useState('desktop');
      const [templateSearchQuery, setTemplateSearchQuery] = useState('');

      const [emailCampaigns, setEmailCampaigns] = useState([
        { id: 'em-1', name: 'Duplicado de Assembleia Geral 11/11', isSmart: true, status: 'enviados', date: '12/11/2026 11:00', selected: 30601, statusIcon: 'red_alert', openRate: '11,77%', clickRate: '0,10%', bounceRate: '1,51%', spamRate: '0,00%', unsubRate: '0,02%' },
        { id: 'em-2', name: 'Assembleia Geral 11/11', isSmart: true, status: 'enviados', date: '12/11/2026 08:30', selected: 10597, statusIcon: 'orange_minus', openRate: '35,52%', clickRate: '0,31%', bounceRate: '0,72%', spamRate: '0,00%', unsubRate: '0,01%' },
        { id: 'em-3', name: 'ENCONTRO CONTABILIDADES 09/11/2026', isSmart: false, status: 'enviados', date: '10/11/2026 10:21', selected: 692, statusIcon: 'red_alert', openRate: '13,25%', clickRate: '0,58%', bounceRate: '0,72%', spamRate: '0,00%', unsubRate: '0,00%' },
        { id: 'em-4', name: 'Consulta às empresas sobre adaptação negociada das jornadas 09/11', isSmart: true, status: 'enviados', date: '10/11/2026 08:45', selected: 10690, statusIcon: 'orange_minus', openRate: '34,28%', clickRate: '0,31%', bounceRate: '0,66%', spamRate: '0,00%', unsubRate: '0,10%' },
        { id: 'em-5', name: 'COMUNICADO URGENTE: Benefícios Corporativos 2026', isSmart: false, status: 'enviados', date: '05/11/2026 14:15', selected: 14250, statusIcon: 'orange_minus', openRate: '28,90%', clickRate: '1,12%', bounceRate: '0,85%', spamRate: '0,01%', unsubRate: '0,04%' },
        { id: 'em-6', name: 'NR-1 Segurança do Trabalho: Nova Portaria MTE', isSmart: true, status: 'enviados', date: '28/10/2026 09:30', selected: 8940, statusIcon: 'orange_minus', openRate: '31,45%', clickRate: '2,05%', bounceRate: '0,42%', spamRate: '0,00%', unsubRate: '0,02%' },
      ]);

      const [draftEmails, setDraftEmails] = useState([
        { id: 'dr-1', name: 'Venda mais Comercio 17/11', lastEdited: '17/11/2026 10:36' },
        { id: 'dr-2', name: 'TESTE FERIADO 04-11', lastEdited: '04/11/2026 12:34' },
        { id: 'dr-3', name: 'Dr comercio', lastEdited: '07/10/2026 14:23' },
        { id: 'dr-4', name: 'NR-1 24/09/2026', lastEdited: '24/09/2026 15:07' },
        { id: 'dr-5', name: 'Assembleia 14/08', lastEdited: '14/08/2026 11:08' },
        { id: 'dr-6', name: 'Contribuição 05/08', lastEdited: '05/08/2026 14:52' },
      ]);

      const [scheduledEmails, setScheduledEmails] = useState([
        { id: 'sc-1', name: 'Comunicado Feriado Consciência Negra', scheduledDate: '20/11/2026 09:00', recipients: 31200 },
        { id: 'sc-2', name: 'Lembrete 2º Encontro de Contadores', scheduledDate: '16/11/2026 14:00', recipients: 692 },
        { id: 'sc-3', name: 'Campanha NR-1 Segunda Turma', scheduledDate: '25/11/2026 10:00', recipients: 8500 },
      ]);

      const [beeTemplates, setBeeTemplates] = useState([
        { id: 'tpl-1', title: '1 coluna (single_column)', category: 'Conteúdo & Conversão', color: '#EC4899', badge: 'EBOOK', desc: 'Layout focado na entrega de materiais educativos, eBooks e guias práticos com botão de download de alta conversão.' },
        { id: 'tpl-2', title: 'Minimalista (simple_cta)', category: 'Confirmação & Onboarding', color: '#10B981', badge: 'CTA RÁPIDO', desc: 'Design limpo e direto com foco exclusivo em uma ação principal, ideal para validações e confirmações rápidas.' },
        { id: 'tpl-3', title: 'Mensagem Simples', category: 'Comunicação Pessoal', color: '#6366F1', badge: 'HUMANIZADO', desc: 'Formato carta pessoal personalizada com variáveis dinâmicas (*|PRIMEIRO_NOME|*, *|EMPRESA|*) e assinatura do remetente.' },
        { id: 'tpl-4', title: 'Newsletter', category: 'Informativo', color: '#8B5CF6', badge: 'EDITORIAL', desc: 'Estrutura em blocos editoriais para compilação semanal de notícias do comércio, artigos e convites para eventos.' },
        { id: 'tpl-5', title: 'Confirmação de Pedido', category: 'Transacional', color: '#3B82F6', badge: 'TRANSAÇÃO', desc: 'Estrutura para envio de comprovantes de filiação, recibos sindicais e detalhamento de solicitações corporativas.' },
        { id: 'tpl-6', title: 'Moda / Coleção de Outono', category: 'Visual & Produtos', color: '#F59E0B', badge: 'CATÁLOGO', desc: 'Visual estilo revista com fotografias destacadas, cartões de produtos e botões promocionais.' },
        { id: 'tpl-7', title: 'Receba nossas boas-vindas!', category: 'Boas-Vindas', color: '#EAB308', badge: 'ONBOARDING', desc: 'Design acolhedor com paleta amigável e blocos explicativos para apresentar benefícios a novos associados.' },
        { id: 'tpl-8', title: 'Varejo / Oferta Especial', category: 'Comercial & Vendas', color: '#EF4444', badge: 'PROMOÇÃO', desc: 'Layout comercial com badges de oportunidade, condições exclusivas e contadores promocionais.' },
      ]);

      // CRM Deals
      const [pipelineStages, setPipelineStages] = useState([
        { id: 'pesquisa', title: 'Pesquisa', color: 'border-blue-400' },
        { id: 'avaliacao', title: 'Avaliação', color: 'border-amber-400' },
        { id: 'demonstracao', title: 'Demonstração', color: 'border-purple-400' },
        { id: 'proposta', title: 'Proposta', color: 'border-indigo-400' },
        { id: 'fechamento', title: 'Fechamento', color: 'border-emerald-500' },
      ]);

      const [deals, setDeals] = useState([
        { id: 'deal-1', lead: 'Silas Ferreira da Silva', company: 'BMP Utilidades', stage: 'pesquisa', value: 2400, stars: 2, status: 'open' },
        { id: 'deal-2', lead: 'Ana Paula Botelho', company: 'Contabilidade Botelho', stage: 'proposta', value: 7200, stars: 5, status: 'open' },
        { id: 'deal-3', lead: 'Aline Dias Menandro', company: 'Controller Administradora', stage: 'avaliacao', value: 3600, stars: 3, status: 'open' },
        { id: 'deal-4', lead: 'Daniela Beatriz Souza', company: 'Guarulhos Logística', stage: 'fechamento', value: 4800, stars: 5, status: 'won' },
      ]);

      const showToast = (msg) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(null), 3500);
      };

      // Gerenciamento do Hover na Barra Lateral com Alinhamento Dinâmico por Ícone
      const handleSidebarMouseEnter = (menuKey, e) => {
        if (flyoutTimeoutRef.current) clearTimeout(flyoutTimeoutRef.current);
        if (!menuKey) {
          setActiveFlyoutMenu(null);
          return;
        }
        if (e && e.currentTarget) {
          const aside = e.currentTarget.closest('aside');
          const asideRect = aside ? aside.getBoundingClientRect() : { top: 56 };
          const rect = e.currentTarget.getBoundingClientRect();
          const relativeTop = rect.top - asideRect.top;
          
          // Limita para que o menu nunca transborde abaixo da janela visível
          const maxTop = window.innerHeight - asideRect.top - 260;
          const targetTop = Math.max(8, Math.min(relativeTop - 6, maxTop > 8 ? maxTop : relativeTop - 6));
          
          setFlyoutTop(targetTop);
          // Alinha o ponteiro/seta exatamente no centro do botão do ícone
          const pointerOffset = Math.max(12, Math.min(240, (relativeTop + 14) - targetTop));
          setArrowTop(pointerOffset);
        }
        setActiveFlyoutMenu(menuKey);
      };

      const handleSidebarMouseLeave = () => {
        flyoutTimeoutRef.current = setTimeout(() => {
          setActiveFlyoutMenu(null);
        }, 180);
      };

      const handleFlyoutMouseEnter = () => {
        if (flyoutTimeoutRef.current) clearTimeout(flyoutTimeoutRef.current);
      };

      const handleFlyoutMouseLeave = () => {
        flyoutTimeoutRef.current = setTimeout(() => {
          setActiveFlyoutMenu(null);
        }, 180);
      };

      // Navegação a partir de Submenu
      const navigateTo = (route) => {
        setCurrentRoute(route);
        setActiveFlyoutMenu(null);
        let path = '/';
        if (route === 'lp-editor') path = '/landing-pages/9103501/editar';
        else if (route === 'lp-details') path = '/landing-pages/9103501';
        else if (route === 'new-lp-page') path = '/landing-pages/nova';
        else if (route === 'lps') path = '/landing-pages';
        
        // Mapeamento Bidirecional das 7 Rotas de Contatos
        else if (route === 'leads') path = '/leads';
        else if (route === 'new-lead-page') path = '/leads/novo';
        else if (route === 'lead-exports-page') path = '/leads/exportacoes';
        else if (route === 'contact-imports-page') path = '/contact_imports';
        else if (route === 'new-contact-import-page') path = '/contact_imports/new';
        else if (route === 'segmentacoes') path = '/segmentation/index';
        else if (route === 'segmentation-builder') path = '/segmentation/new';
        else if (route === 'campos') path = '/campos-personalizados';
        else if (route === 'new-custom-field-page') path = '/campos-personalizados/novo';
        else if (route === 'lead_scoring') path = '/lead-scoring';
        else if (route === 'lead-detail') path = '/leads/detalhes';
        
        else if (route === 'emails' || route === 'emails-sent') path = '/emails/sent';
        else if (route === 'bee-templates') path = '/bee_templates';
        else if (route === 'workflows') path = '/automacao';
        else if (route === 'workflow-editor') path = '/automacao/editor';
        else if (route === 'whatsapp') path = '/whatsapp';
        else if (route === 'social') path = '/midias-sociais';
        else if (route === 'analytics') path = '/analise/canais';
        else if (route === 'crm') path = '/crm';
        else if (route === 'settings') path = '/configuracoes';
        else if (route === 'dashboard') path = '/';

        try {
          if (window.location.protocol === 'file:') {
            window.location.hash = path.replace('/', '#');
          } else if (window.location.pathname !== path) {
            window.history.pushState({ route }, '', path);
          }
        } catch (e) {}
      };

      useEffect(() => {
        const handlePopState = () => {
          setCurrentRoute(getRouteFromUrl());
        };
        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
      }, []);

      // Ações de Criação
      const handleCreateLead = (e) => {
        e.preventDefault();
        if (!newLeadForm.name || !newLeadForm.email) return;

        const createdLead = {
          id: `lead-${Date.now()}`,
          name: newLeadForm.name,
          email: newLeadForm.email,
          company: newLeadForm.company || 'Empresa Parceira',
          jobTitle: newLeadForm.jobTitle || 'Contato Comercial',
          phone: newLeadForm.phone || '+55 (11) 90000-0000',
          stage: 'Lead',
          owner: 'Sem dono',
          profile: newLeadForm.profile || 'B',
          score: 50,
          conversions: 1,
          lastConversion: 'Agora mesmo',
          lastEvent: 'cadastro-manual-crm',
          tags: newLeadForm.tags ? newLeadForm.tags.split(',').map(t => t.trim()) : ['novo-lead'],
          lgpdConsent: true,
          notes: '',
          timeline: [
            { id: `t-${Date.now()}`, type: 'conversion', title: 'Lead inserido manualmente na base', date: 'Agora', desc: 'Origem: Inserção Manual' }
          ]
        };

        setLeads([createdLead, ...leads]);
        setLeadsCount(leadsCount + 1);
        setModalOpen(null);
        setNewLeadForm({ name: '', email: '', company: '', jobTitle: '', phone: '', profile: 'A', tags: '' });
        if (currentRoute !== 'dashboard') {
          navigateTo('leads');
        }
        showToast(`Lead "${createdLead.name}" inserido com sucesso na base!`);
      };

      const handleCreateEmail = (e) => {
        e.preventDefault();
        if (!newEmailForm.name) return;

        const createdEmail = {
          id: `em-${Date.now()}`,
          name: newEmailForm.name,
          subject: newEmailForm.subject || newEmailForm.name,
          isSmart: newEmailForm.isSmart,
          status: 'rascunhos',
          date: 'Criado agora',
          selected: leadsCount,
          openRate: '0,0%',
          clickRate: '0,0%',
          bounceRate: '0,0%'
        };

        setEmailCampaigns([createdEmail, ...emailCampaigns]);
        setEmailsTab('rascunhos');
        setModalOpen(null);
        navigateTo('emails');
        setNewEmailForm({ name: '', subject: '', fromName: 'Sincomércio Guarulhos', fromEmail: 'comunicacao@sincomercioguarulhos.com.br', template: 'single_column', isSmart: true });
        showToast(`Campanha de e-mail "${createdEmail.name}" criada com sucesso! Veja em Rascunhos.`);
      };

      const handleCreateWorkflow = (e) => {
        e.preventDefault();
        if (!newWfForm.name) return;

        const newWfId = `wf-${Date.now()}`;
        const createdWf = {
          id: newWfId,
          name: newWfForm.name,
          status: 'ATIVO',
          leadsCount: 0,
          createdDate: 'Agora mesmo',
          updatedDate: 'Agora mesmo',
          nodes: [
            {
              id: 'node-trigger',
              type: 'TRIGGER',
              title: 'Devem percorrer o fluxo',
              badge: 'Critério de Entrada',
              criteriaLabel: newWfForm.triggerType === 'tag_adicionada' ? 'receberam a tag' : 'converteram no evento',
              criteriaValue: newWfForm.triggerEvent || 'formulario-site-principal'
            },
            {
              id: `node-delay-${Date.now()}`,
              type: 'WTDEL',
              title: 'Espera',
              icon: '⏱',
              iconColor: 'bg-amber-500',
              display: 'Aguardar 1 dia útil',
              config: { duration: 1, unit: 'dias' }
            },
            {
              id: `node-action-${Date.now()}`,
              type: 'SNDEM',
              title: 'Enviar email',
              icon: '✉',
              iconColor: 'bg-purple-600',
              display: `Email: Boas-vindas ${newWfForm.name}`,
              config: { emailName: `Boas-vindas ${newWfForm.name}` }
            }
          ]
        };

        setWorkflows([createdWf, ...workflows]);
        setActiveWorkflow(createdWf);
        setModalOpen(null);
        navigateTo('workflow-editor');
        setNewWfForm({ name: '', triggerType: 'converteram_evento', triggerEvent: 'reuniao-de-alinhamento-de-expectativas-negociacoes-database-2026-2027' });
        showToast(`Fluxo "${createdWf.name}" criado com sucesso! Abrindo editor visual.`);
      };

      const handleCreateDeal = (e) => {
        e.preventDefault();
        if (!newDealForm.lead) return;

        const createdDeal = {
          id: `deal-${Date.now()}`,
          lead: newDealForm.lead,
          company: newDealForm.company || 'Empresa Parceira',
          stage: newDealForm.stage || 'pesquisa',
          value: Number(newDealForm.value) || 3500,
          stars: Number(newDealForm.stars) || 3,
          status: 'open'
        };

        setDeals([createdDeal, ...deals]);
        setModalOpen(null);
        navigateTo('crm');
        setNewDealForm({ lead: '', company: '', value: 3500, stage: 'pesquisa', stars: 3 });
        showToast(`Oportunidade para "${createdDeal.lead}" criada no Funil de Vendas!`);
      };

      const handleCreateLP = (e) => {
        e.preventDefault();
        if (!newLpForm.title) return;

        const createdLp = {
          id: `lp-${Date.now()}`,
          title: newLpForm.title,
          slug: newLpForm.slug || newLpForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          visitors: 0,
          conversions: 0,
          rate: '0,00%',
          status: 'Publicada',
          date: 'Hoje'
        };

        setLandingPages([createdLp, ...landingPages]);
        setModalOpen(null);
        navigateTo('lps');
        setNewLpForm({ title: '', category: 'Geração de Leads', slug: '' });
        showToast(`Landing Page "${createdLp.title}" publicada com sucesso!`);
      };

      const handleCreateForm = (e) => {
        e.preventDefault();
        if (!newFormForm.title) return;

        const createdForm = {
          id: `form-${Date.now()}`,
          title: newFormForm.title,
          conversions: 0,
          fieldsCount: 4,
          date: 'Hoje'
        };

        setFormsList([createdForm, ...formsList]);
        setModalOpen(null);
        navigateTo('forms');
        setNewFormForm({ title: '', buttonText: 'Quero Receber' });
        showToast(`Formulário "${createdForm.title}" criado! Código de incorporação disponível.`);
      };

      const handleCreateSegment = (e) => {
        e.preventDefault();
        if (!newSegmentForm.title) return;

        const createdSeg = {
          id: `seg-${Date.now()}`,
          title: newSegmentForm.title,
          count: Math.floor(Math.random() * 800) + 120,
          criteria: `Critério: ${newSegmentForm.conditionType} = ${newSegmentForm.conditionValue}`
        };

        setSegmentations([createdSeg, ...segmentations]);
        setModalOpen(null);
        navigateTo('segmentacoes');
        setNewSegmentForm({ title: '', conditionType: 'tag', conditionValue: 'tomador-decisao' });
        showToast(`Segmentação "${createdSeg.title}" criada com ${createdSeg.count} leads qualificados!`);
      };

      const handleCreateCustomField = (e) => {
        e.preventDefault();
        if (!newFieldForm.label) return;
        const ident = newFieldForm.label.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '_');
        const createdField = {
          id: `cf-${Date.now()}`,
          label: newFieldForm.label,
          identifier: ident,
          type: newFieldForm.type,
          isRequired: newFieldForm.isRequired,
          origin: 'Personalizado',
          options: newFieldForm.options
        };
        setCustomFields([...customFields, createdField]);
        setModalOpen(null);
        navigateTo('campos');
        setNewFieldForm({ label: '', type: 'Texto', isRequired: false, options: '' });
        showToast(`Campo personalizado "${createdField.label}" criado com sucesso!`);
      };

      const handleAddScoringGroup = (e) => {
        e.preventDefault();
        if (!newScoringGroupForm.name) return;
        const newGroup = {
          id: `ig-${Date.now()}`,
          name: newScoringGroupForm.name,
          points: Number(newScoringGroupForm.points) || 10,
          icon: '📄',
          count: 0
        };
        setInterestGroups([...interestGroups, newGroup]);
        setModalOpen(null);
        setNewScoringGroupForm({ name: '', points: 20 });
        showToast(`Grupo de atividade "${newGroup.name}" adicionado com ${newGroup.points} pontos!`);
      };

      const handleExecuteImport = () => {
        const importedLeads = [
          {
            id: `lead-imp-${Date.now()}-1`,
            name: 'Carlos Eduardo Nogueira',
            email: 'carlos.nogueira@industriasp.com.br',
            phone: '+55 (11) 98111-2233',
            company: 'Nogueira Indústria Metalúrgica',
            jobTitle: 'Diretor Industrial',
            stage: 'Lead',
            owner: 'Sem dono',
            profile: 'A',
            score: 75,
            conversions: 1,
            lastConversion: 'Agora (Importação)',
            lastEvent: 'importacao-planilha-csv',
            tags: [importAutoTag, 'industria-sp'],
            lgpdConsent: true,
            notes: 'Importado via planilha CSV.',
            timeline: [{ id: `t-imp-1`, type: 'conversion', title: 'Importado para a Base', date: 'Agora', desc: `Arquivo: ${importSelectedFile}` }]
          },
          {
            id: `lead-imp-${Date.now()}-2`,
            name: 'Mariana Vasconcelos',
            email: 'mariana@vasconceloscontabil.com.br',
            phone: '+55 (11) 97222-3344',
            company: 'Vasconcelos & Sócios Contabilidade',
            jobTitle: 'Sócia-Administradora',
            stage: 'Lead',
            owner: 'Sem dono',
            profile: 'A',
            score: 80,
            conversions: 1,
            lastConversion: 'Agora (Importação)',
            lastEvent: 'importacao-planilha-csv',
            tags: [importAutoTag, 'contabilidade'],
            lgpdConsent: true,
            notes: 'Importada via planilha CSV.',
            timeline: [{ id: `t-imp-2`, type: 'conversion', title: 'Importado para a Base', date: 'Agora', desc: `Arquivo: ${importSelectedFile}` }]
          },
          {
            id: `lead-imp-${Date.now()}-3`,
            name: 'Fernando Rocha Lima',
            email: 'fernando.rocha@varejofast.com.br',
            phone: '+55 (11) 96333-4455',
            company: 'Varejo Fast Distribuidora',
            jobTitle: 'Gerente de RH',
            stage: 'Lead',
            owner: 'Sem dono',
            profile: 'B',
            score: 45,
            conversions: 1,
            lastConversion: 'Agora (Importação)',
            lastEvent: 'importacao-planilha-csv',
            tags: [importAutoTag, 'varejo'],
            lgpdConsent: true,
            notes: 'Importado via planilha CSV.',
            timeline: [{ id: `t-imp-3`, type: 'conversion', title: 'Importado para a Base', date: 'Agora', desc: `Arquivo: ${importSelectedFile}` }]
          }
        ];

        setLeads([...importedLeads, ...leads]);
        setLeadsCount(prev => prev + 150);
        setModalOpen(null);
        setImportStep(1);
        showToast('✓ 150 Leads importados com sucesso! Tags e consentimentos LGPD registrados.');
      };

      const handleAddNode = (actionType, title, icon, iconColor, defaultDisplay, config = {}) => {
        const newNode = {
          id: `node-${Date.now()}`,
          type: actionType,
          title: title,
          icon: icon,
          iconColor: iconColor,
          display: defaultDisplay,
          config: config
        };

        const updatedNodes = [...activeWorkflow.nodes];
        if (insertIndex !== null && insertIndex < updatedNodes.length) {
          updatedNodes.splice(insertIndex + 1, 0, newNode);
        } else {
          updatedNodes.push(newNode);
        }

        setActiveWorkflow({ ...activeWorkflow, nodes: updatedNodes });
        setDrawerOpen(null);
        setInsertIndex(null);
        setSelectedNodeId(newNode.id);
        showToast(`Ação "${title}" adicionada com sucesso ao fluxo!`);
      };

      const handleDeleteNode = (nodeId) => {
        if (nodeId === 'node-trigger') {
          showToast('O nó de entrada (Gatilho) não pode ser removido.');
          return;
        }
        setActiveWorkflow({
          ...activeWorkflow,
          nodes: activeWorkflow.nodes.filter(n => n.id !== nodeId)
        });
        setSelectedNodeId(null);
        setDrawerOpen(null);
        showToast('Nó removido do fluxo.');
      };

      const handleExportCSV = () => {
        const headers = ['ID', 'Nome', 'Email', 'Empresa', 'Cargo', 'Celular', 'Estagio', 'Perfil', 'Score', 'Conversoes'];
        const rows = leads.map(l => [l.id, `"${l.name}"`, l.email, `"${l.company}"`, `"${l.jobTitle}"`, `"${l.phone}"`, l.stage, l.profile, l.score, l.conversions]);
        const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
        const link = document.createElement('a');
        link.setAttribute('href', encodeURI(csvContent));
        link.setAttribute('download', `leads_rd_${Date.now()}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast('Exportação CSV gerada e baixada com sucesso!');
      };

      const selectedLead = leads.find(l => l.id === selectedLeadId) || leads[0];

      if (currentRoute === 'lp-editor') {
        const lpItem = selectedLp || landingPages.find(l => l.id === 'lp-encontro') || landingPages[0];
        return (
          <LPEditor
            lpItem={lpItem}
            onBack={() => navigateTo('lps')}
            onSave={(updated) => {
              setLandingPages(landingPages.map(lp => lp.id === updated.id ? updated : lp));
              setSelectedLp(updated);
              showToast(`Landing Page "${updated.title}" salva com sucesso!`);
            }}
            onAdvance={(updated) => {
              setLandingPages(landingPages.map(lp => lp.id === updated.id ? { ...updated, status: 'Publicada' } : lp));
              showToast(`Landing Page "${updated.title}" salva e publicada com sucesso!`);
              setTimeout(() => navigateTo('lps'), 400);
            }}
            onPreview={() => setModalOpen('lp-preview')}
            showToast={showToast}
          />
        );
      }

      return (
        <div className="flex flex-col h-screen w-screen bg-rd-navy text-rd-dark select-none">
          
          {/* TOAST FLUTUANTE DE SUCESSO */}
          {toastMessage && (
            <div className="fixed bottom-6 right-6 z-50 bg-rd-tealDark text-white px-5 py-3 rounded-xl shadow-2xl flex items-center space-x-3 border border-rd-cyan animate-bounce">
              <span className="text-rd-cyan font-bold text-lg">✓</span>
              <span className="text-sm font-semibold">{toastMessage}</span>
            </div>
          )}

          {/* ======================================================== */}
          {/* CABEÇALHO OFICIAL RD MARKETING */}
          {/* ======================================================== */}
          <header className="h-14 bg-rd-navy px-4 flex items-center justify-between border-b border-slate-800 text-white shrink-0 z-40">
            <div className="flex items-center space-x-3">
              <div
                className="flex items-center space-x-2 cursor-pointer hover:opacity-90 transition p-1.5 rounded-lg hover:bg-slate-800/60"
                onClick={() => navigateTo('dashboard')}
              >
                <OrigamiIcon />
                <span className="font-extrabold text-lg tracking-tight text-white">RD Marketing</span>
                <span className="text-xs text-slate-400">▾</span>
              </div>
            </div>

            {currentRoute === 'workflow-editor' && (
              <div className="flex items-center space-x-3 text-sm">
                <span className="text-slate-600">|</span>
                <button onClick={() => navigateTo('workflows')} className="text-slate-300 hover:text-white transition">
                  Fluxos de Automação
                </button>
                <span className="text-slate-600">/</span>
                <div
                  onClick={() => {
                    const newName = prompt('Novo nome do fluxo:', activeWorkflow.name);
                    if (newName) {
                      setActiveWorkflow({ ...activeWorkflow, name: newName });
                      showToast(`Fluxo renomeado para "${newName}"`);
                    }
                  }}
                  className="flex items-center space-x-1.5 font-bold text-white bg-slate-800/80 px-2.5 py-1 rounded-md cursor-pointer hover:bg-slate-700 transition"
                  title="Clique para renomear"
                >
                  <span>{activeWorkflow.name}</span>
                  <span className="text-rd-cyan text-xs">✎</span>
                </div>
              </div>
            )}

            <div className="flex items-center space-x-2.5">
              <button onClick={() => setModalOpen('ai-copilot')} className="p-1.5 hover:bg-slate-800 rounded-full text-rd-cyan transition" title="Copiloto de IA">
                <StarAiIcon />
              </button>
              <button onClick={() => setModalOpen('products-menu')} className="p-1.5 hover:bg-slate-800 rounded-full text-slate-300 transition" title="Produtos">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M4 4h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 10h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 16h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4z"/></svg>
              </button>
              <div className="relative">
                <button onClick={() => setModalOpen('notifications')} className="p-1.5 hover:bg-slate-800 rounded-full text-slate-300 transition" title="Notificações">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
                </button>
                <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full"></span>
              </div>
              <div
                onClick={() => setModalOpen('account-menu')}
                className="flex items-center space-x-2 bg-slate-800/90 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition"
              >
                <span className="w-5 h-5 rounded-full bg-rd-cyan/20 text-rd-cyan flex items-center justify-center font-bold text-[10px]">🏢</span>
                <span className="max-w-[190px] truncate">{accountName}</span>
                <span className="text-slate-400">▾</span>
              </div>
              {currentRoute === 'workflow-editor' && (
                <button onClick={() => navigateTo('workflows')} className="text-xs font-bold text-rd-cyan hover:text-white transition ml-2 border border-rd-cyan/40 px-3 py-1 rounded-md">
                  Sair do editor
                </button>
              )}
            </div>
          </header>

          {/* ======================================================== */}
          {/* ESTRUTURA PRINCIPAL COM HOVER REAL NA SIDEBAR */}
          {/* ======================================================== */}
          <div className="flex flex-1 overflow-hidden relative">
            
            {/* SIDEBAR COM HOVER INSTANTÂNEO */}
            <aside className="w-14 bg-rd-navy flex flex-col items-center py-3 space-y-3 shrink-0 text-slate-400 z-30 select-none">
              
              {/* 1. Início */}
              <button
                onMouseEnter={() => handleSidebarMouseEnter(null)}
                onClick={() => navigateTo('dashboard')}
                className={`p-2.5 rounded-lg transition ${currentRoute === 'dashboard' ? 'bg-rd-cyan text-rd-navy font-bold shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}
                title="Início"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
              </button>

              {/* 2. Contatos */}
              <div
                onMouseEnter={(e) => handleSidebarMouseEnter('contatos', e)}
                onMouseLeave={handleSidebarMouseLeave}
                className="relative"
              >
                <button
                  onClick={() => navigateTo('leads')}
                  className={`p-2.5 rounded-lg transition ${currentRoute === 'leads' || currentRoute === 'lead-detail' || currentRoute === 'segmentacoes' || currentRoute === 'lead_scoring' || activeFlyoutMenu === 'contatos' ? 'bg-rd-cyan text-rd-navy font-bold shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}
                  aria-label="Contatos"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
                </button>
              </div>

              {/* 3. Canais */}
              <div
                onMouseEnter={(e) => handleSidebarMouseEnter('canais', e)}
                onMouseLeave={handleSidebarMouseLeave}
                className="relative"
              >
                <button
                  onClick={() => navigateTo('emails')}
                  className={`p-2.5 rounded-lg transition ${currentRoute === 'emails' || currentRoute === 'emails-sent' || currentRoute === 'bee-templates' || currentRoute === 'whatsapp' || activeFlyoutMenu === 'canais' ? 'bg-rd-cyan text-rd-navy font-bold shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}
                  aria-label="Canais"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </button>
              </div>

              {/* 4. Conversão */}
              <div
                onMouseEnter={(e) => handleSidebarMouseEnter('conversao', e)}
                onMouseLeave={handleSidebarMouseLeave}
                className="relative"
              >
                <button
                  onClick={() => navigateTo('lps')}
                  className={`p-2.5 rounded-lg transition ${currentRoute === 'lps' || currentRoute === 'forms' || currentRoute === 'popups' || activeFlyoutMenu === 'conversao' ? 'bg-rd-cyan text-rd-navy font-bold shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}
                  aria-label="Conversão"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"/></svg>
                </button>
              </div>

              {/* 5. Mídias Sociais */}
              <div
                onMouseEnter={(e) => handleSidebarMouseEnter('sociais', e)}
                onMouseLeave={handleSidebarMouseLeave}
                className="relative"
              >
                <button
                  onClick={() => navigateTo('social')}
                  className={`p-2.5 rounded-lg transition ${currentRoute === 'social' || activeFlyoutMenu === 'sociais' ? 'bg-rd-cyan text-rd-navy font-bold shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}
                  aria-label="Mídias Sociais"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
                </button>
              </div>

              {/* 6. Automação */}
              <div
                onMouseEnter={(e) => handleSidebarMouseEnter('automacao', e)}
                onMouseLeave={handleSidebarMouseLeave}
                className="relative"
              >
                <button
                  onClick={() => navigateTo('workflows')}
                  className={`p-2.5 rounded-lg transition ${currentRoute === 'workflows' || currentRoute === 'workflow-editor' || activeFlyoutMenu === 'automacao' ? 'bg-rd-cyan text-rd-navy font-bold shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}
                  aria-label="Automação"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
                </button>
              </div>

              {/* 7. Análise */}
              <div
                onMouseEnter={(e) => handleSidebarMouseEnter('analise', e)}
                onMouseLeave={handleSidebarMouseLeave}
                className="relative"
              >
                <button
                  onClick={() => navigateTo('analytics')}
                  className={`p-2.5 rounded-lg transition ${currentRoute === 'analytics' || activeFlyoutMenu === 'analise' ? 'bg-rd-cyan text-rd-navy font-bold shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}
                  aria-label="Análise"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
                </button>
              </div>

              {/* 8. Vender (CRM) */}
              <div
                onMouseEnter={(e) => handleSidebarMouseEnter('vender', e)}
                onMouseLeave={handleSidebarMouseLeave}
                className="relative"
              >
                <button
                  onClick={() => navigateTo('crm')}
                  className={`p-2.5 rounded-lg transition ${currentRoute === 'crm' || activeFlyoutMenu === 'vender' ? 'bg-rd-cyan text-rd-navy font-bold shadow-md' : 'hover:bg-slate-800 hover:text-white'}`}
                  aria-label="Vender (CRM)"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </button>
              </div>

            </aside>

            {/* ======================================================== */}
            {/* SUBMENU FLUTUANTE OFICIAL NO HOVER (FLYOUT POPOVER RD STATION) */}
            {/* ======================================================== */}
            {activeFlyoutMenu && (
              <div
                onMouseEnter={handleFlyoutMouseEnter}
                onMouseLeave={handleFlyoutMouseLeave}
                style={{ top: `${flyoutTop}px` }}
                className="absolute left-14 bg-[#0E2333] rounded-lg shadow-[0_12px_28px_rgba(0,0,0,0.55),0_4px_10px_rgba(0,0,0,0.3)] border border-slate-700/60 w-64 py-2 z-50 animate-flyout text-sm text-white select-none before:absolute before:-left-3 before:top-0 before:bottom-0 before:w-3"
              >
                {/* Seta indicadora apontando diretamente para o ícone hovered */}
                <div
                  style={{ top: `${arrowTop}px` }}
                  className="absolute -left-1.5 w-3 h-3 bg-[#0E2333] border-l border-b border-slate-700/60 rotate-45 pointer-events-none transition-all duration-150"
                />

                {/* 1. CONTATOS */}
                {activeFlyoutMenu === 'contatos' && (
                  <div className="py-2 w-64 bg-[#0a1926] text-white rounded-xl shadow-2xl border border-slate-700/60 animate-fadeIn">
                    <div className="px-5 py-2 text-sm font-bold text-[#00C0DB] tracking-wide">
                      Contatos
                    </div>
                    <div className="py-1 space-y-0.5">
                      <button onClick={() => navigateTo('leads')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition cursor-pointer">
                        <span>Base de Leads</span>
                      </button>
                      <button onClick={() => navigateTo('lead-exports-page')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Exportação de Leads</span>
                      </button>
                      <button onClick={() => navigateTo('contact-imports-page')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Importação de Leads</span>
                      </button>

                      <div className="border-t border-slate-700/60 my-1.5"></div>

                      <div className="px-5 pt-1.5 pb-1 text-xs font-bold text-slate-300">
                        Segmentação
                      </div>
                      <button onClick={() => navigateTo('segmentacoes')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition cursor-pointer">
                        <span>Segmentações de Leads</span>
                      </button>
                      <button onClick={() => navigateTo('segmentation-builder')} className="w-full px-5 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition cursor-pointer">
                        <span>+ Criar Segmentação</span>
                        <span className="text-[10px] text-[#00C0DB] font-bold">Construtor</span>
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

                {/* 2. CANAIS */}
                {activeFlyoutMenu === 'canais' && (
                  <div className="py-1">
                    <div className="px-4 py-2 text-sm font-bold text-[#00C0DB] tracking-wide">
                      Canais
                    </div>
                    <div className="py-1 space-y-0.5">
                      <button onClick={() => navigateTo('emails-sent')} className="w-full px-4 py-2 text-left text-[13px] font-bold text-[#00C0DB] hover:bg-white/10 flex items-center justify-between transition cursor-pointer">
                        <span>E-mail Marketing</span>
                        <span className="text-[10px] bg-purple-900/80 text-purple-200 font-bold px-1.5 py-0.5 rounded">698</span>
                      </button>
                      <button onClick={() => navigateTo('bee-templates')} className="w-full px-4 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition cursor-pointer">
                        <span>Modelos de E-mail</span>
                        <span className="text-[10px] bg-[#00C0DB] text-[#0A1926] font-black px-1.5 py-0.5 rounded-full uppercase">BEE</span>
                      </button>
                      <button onClick={() => navigateTo('whatsapp')} className="w-full px-4 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition cursor-pointer">
                        <span>Mensagem de WhatsApp</span>
                        <span className="text-[10px] bg-emerald-900/60 text-emerald-300 font-bold px-1.5 py-0.5 rounded-full uppercase">OFICIAL</span>
                      </button>
                      <button onClick={() => showToast('Disparos de Mensagens de SMS ativos!')} className="w-full px-4 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition cursor-pointer">
                        <span>Mensagem de SMS</span>
                        <span className="text-[10px] bg-[#00C0DB] text-[#0A1926] font-extrabold px-1.5 py-0.5 rounded-full uppercase">NOVO</span>
                      </button>
                      <button onClick={() => showToast('Notificações Web Push prontas para ativação!')} className="w-full px-4 py-2 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition cursor-pointer">
                        <span>Web Push</span>
                        <span className="text-[10px] bg-[#00C0DB] text-[#0A1926] font-extrabold px-1.5 py-0.5 rounded-full uppercase">NOVO</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* 3. CONVERSÃO */}
                {activeFlyoutMenu === 'conversao' && (
                  <div className="py-1">
                    <div className="px-4 py-2 text-sm font-bold text-[#00C0DB] tracking-wide">
                      Conversão
                    </div>
                    <div className="py-0.5 space-y-0.5">
                      <button onClick={() => navigateTo('lps')} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition">
                        <span>Landing Pages</span>
                        <span className="text-[10px] bg-sky-900/60 text-sky-300 font-bold px-1.5 py-0.5 rounded">4 Criadas</span>
                      </button>
                      <button onClick={() => navigateTo('new-lp-page')} className="w-full px-4 py-1.5 text-left text-[13px] font-bold text-rd-cyan hover:bg-white/10 transition">
                        + Criar Landing Page
                      </button>
                      <button onClick={() => navigateTo('forms')} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Formulários
                      </button>
                      <button onClick={() => { showToast('Integração de Formulários via Webhook e API'); setActiveFlyoutMenu(null); }} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Integração de Formulários
                      </button>
                      <button onClick={() => navigateTo('popups')} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Pop-ups
                      </button>
                      <button onClick={() => { showToast('Botões de WhatsApp flutuantes para sites'); setActiveFlyoutMenu(null); }} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Botões de WhatsApp
                      </button>
                    </div>
                  </div>
                )}

                {/* 4. MÍDIAS SOCIAIS */}
                {activeFlyoutMenu === 'sociais' && (
                  <div className="py-1">
                    <div className="px-4 py-2 text-sm font-bold text-[#00C0DB] tracking-wide">
                      Mídias Sociais
                    </div>
                    <div className="py-0.5 space-y-0.5">
                      <button onClick={() => navigateTo('social')} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Postagem em Mídias Sociais
                      </button>
                      <button onClick={() => { showToast('Integração com Facebook & Instagram Lead Ads'); setActiveFlyoutMenu(null); }} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Lead Ads
                      </button>
                      <button onClick={() => { showToast('Públicos Personalizados para Anúncios Meta/Google'); setActiveFlyoutMenu(null); }} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Públicos para Anúncios
                      </button>
                      <button onClick={() => { showToast('Página de Link da Bio para Instagram'); setActiveFlyoutMenu(null); }} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Link da Bio
                      </button>
                      <button onClick={() => { showToast('API de Conversões Meta / Facebook Pixel'); setActiveFlyoutMenu(null); }} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Eventos do Facebook Ads
                      </button>
                    </div>
                  </div>
                )}

                {/* 5. AUTOMAÇÃO */}
                {activeFlyoutMenu === 'automacao' && (
                  <div className="py-1">
                    <div className="px-4 py-2 text-sm font-bold text-[#00C0DB] tracking-wide">
                      Automação
                    </div>
                    <div className="py-0.5 space-y-0.5">
                      <button onClick={() => navigateTo('workflows')} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition">
                        <span>Automação de Marketing</span>
                        <span className="text-[10px] bg-emerald-900/60 text-emerald-300 font-bold px-1.5 py-0.5 rounded">6 Ativos</span>
                      </button>
                      <button onClick={() => { setModalOpen('new-workflow'); setActiveFlyoutMenu(null); }} className="w-full px-4 py-1.5 text-left text-[13px] font-bold text-rd-cyan hover:bg-white/10 transition">
                        + Criar Novo Fluxo
                      </button>
                    </div>
                  </div>
                )}

                {/* 6. ANÁLISE */}
                {activeFlyoutMenu === 'analise' && (
                  <div className="py-1">
                    <div className="px-4 py-2 text-sm font-bold text-[#00C0DB] tracking-wide">
                      Análise
                    </div>
                    <div className="py-0.5 space-y-0.5">
                      <button onClick={() => navigateTo('dashboard')} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Análise de Marketing e Vendas
                      </button>
                      <button onClick={() => navigateTo('analytics')} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Análise de Canais
                      </button>
                      <button onClick={() => { showToast('Lead Tracking ativado nas páginas do domínio'); setActiveFlyoutMenu(null); }} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Lead Tracking
                      </button>
                      <button onClick={() => { showToast('Métricas de Anúncios'); setActiveFlyoutMenu(null); }} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition">
                        <span>Análise de Anúncios</span>
                        <span className="text-[10px] bg-[#00C0DB] text-[#0A1926] font-extrabold px-1.5 py-0.5 rounded-full uppercase">NOVO</span>
                      </button>
                      <button onClick={() => { showToast('Páginas mais acessadas com leads gerados'); setActiveFlyoutMenu(null); }} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Páginas Mais Acessadas
                      </button>
                      <button onClick={() => { showToast('Otimização SEO de Páginas'); setActiveFlyoutMenu(null); }} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Otimização de Páginas (SEO)
                      </button>
                      <button onClick={() => { showToast('Radar GEO Inteligente'); setActiveFlyoutMenu(null); }} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition">
                        <span>Radar GEO</span>
                        <span className="text-[10px] bg-[#00C0DB] text-[#0A1926] font-extrabold px-1.5 py-0.5 rounded-full uppercase">NOVO ↗</span>
                      </button>

                      <div className="border-t border-slate-700/60 my-1.5"></div>
                      <div className="px-4 py-1 text-[11px] font-bold text-white/60 uppercase tracking-wider">
                        Análise Avançada
                      </div>
                      <button onClick={() => { showToast('Dashboards Personalizados com BI'); setActiveFlyoutMenu(null); }} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition">
                        <span>Dashboards Personalizados</span>
                        <span className="text-[9px] bg-[#7B1FA2] text-white font-extrabold px-1.5 py-0.5 rounded uppercase">PLANO ADVANCED</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* 7. VENDER (CRM) */}
                {activeFlyoutMenu === 'vender' && (
                  <div className="py-1">
                    <div className="px-4 py-2 text-sm font-bold text-[#00C0DB] tracking-wide">
                      Vender
                    </div>
                    <div className="py-0.5 space-y-0.5">
                      <button onClick={() => navigateTo('crm')} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white flex items-center justify-between transition">
                        <span>RD Station CRM (Funil)</span>
                        <span className="text-[10px] bg-blue-900/60 text-blue-300 font-bold px-1.5 py-0.5 rounded">5 Etapas</span>
                      </button>
                      <button onClick={() => { setModalOpen('new-deal'); setActiveFlyoutMenu(null); }} className="w-full px-4 py-1.5 text-left text-[13px] font-bold text-emerald-400 hover:bg-white/10 transition">
                        + Nova Oportunidade
                      </button>
                      <button onClick={() => { showToast('Previsão e Metas de Vendas (Forecast)'); setActiveFlyoutMenu(null); }} className="w-full px-4 py-1.5 text-left text-[13px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition">
                        Previsão de Vendas (Forecast)
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* CONTAINER BRANCO COM BORDA ARREDONDADA */}
            <main className="flex-1 bg-white rounded-tl-2xl overflow-y-auto flex flex-col relative z-10">

              {/* ======================================================== */}
              {/* TELA: DASHBOARD GERAL - IDÊNTICA AO RD STATION MARKETING OFICIAL */}
              {/* ======================================================== */}
              {currentRoute === 'dashboard' && (
                <div className="p-8 max-w-[1360px] mx-auto w-full space-y-6 animate-fadeIn select-none text-slate-800">
                  
                  {/* 1. TOOLBAR SUPERIOR DO DASHBOARD (Período e Ações) */}
                  <div className="flex items-center justify-between pb-2">
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-bold text-[#002238]">Período</span>
                      
                      {/* Seletor de Período com Popover */}
                      <div className="relative">
                        <button
                          onClick={() => setShowPeriodPicker(!showPeriodPicker)}
                          className="flex items-center space-x-2 border border-slate-300 rounded-lg px-3.5 py-1.5 bg-white text-sm font-semibold text-slate-700 shadow-xs hover:border-slate-400 hover:text-[#002238] transition cursor-pointer"
                        >
                          <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                          </svg>
                          <span>{dashboardPeriod}</span>
                        </button>

                        {showPeriodPicker && (
                          <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-slate-200 rounded-xl shadow-2xl z-50 p-4 animate-fadeIn">
                            <div className="flex items-center justify-between font-bold text-sm text-[#002238] mb-3 pb-2 border-b border-slate-100">
                              <button onClick={() => showToast('Ano anterior')} className="p-1 hover:bg-slate-100 rounded text-slate-500 hover:text-slate-800">◀</button>
                              <span>2026</span>
                              <button onClick={() => showToast('Próximo ano')} className="p-1 hover:bg-slate-100 rounded text-slate-500 hover:text-slate-800">▶</button>
                            </div>
                            <div className="grid grid-cols-3 gap-2 text-xs font-semibold">
                              {['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'].map((m, idx) => (
                                <button
                                  key={m}
                                  onClick={() => {
                                    const months = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
                                    setDashboardPeriod(`${months[idx]} 2026`);
                                    setShowPeriodPicker(false);
                                    showToast(`Período alterado para ${months[idx]} 2026`);
                                  }}
                                  className={`py-2 rounded-lg text-center transition ${idx === 10 ? 'bg-[#002238] text-white font-bold' : 'hover:bg-slate-100 text-slate-700'}`}
                                >
                                  {m}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <span className="text-xs text-slate-400 font-normal pl-2">Última atualização em: 16/11/2026</span>
                    </div>

                    {/* Botões Rápidos de Criação e Ação */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => navigateTo('new-lead-page')}
                        className="bg-sky-800 hover:bg-sky-900 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition shadow-2xs flex items-center space-x-1.5 cursor-pointer"
                      >
                        <span>+ Inserir Lead</span>
                      </button>
                      <button
                        onClick={() => setModalOpen('new-email')}
                        className="bg-purple-700 hover:bg-purple-800 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition shadow-2xs flex items-center space-x-1.5 cursor-pointer"
                      >
                        <span>+ Criar E-mail</span>
                      </button>
                      <button
                        onClick={() => navigateTo('new-lp-page')}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-lg text-xs transition shadow-2xs flex items-center space-x-1.5 cursor-pointer"
                      >
                        <span>+ Criar Landing Page</span>
                      </button>

                      <div className="w-px h-6 bg-slate-200 mx-1"></div>

                      <button
                        onClick={() => setFunnelDrawer('metas')}
                        className="p-1.5 text-[#0082c4] hover:bg-slate-100 rounded-lg transition"
                        title="Metas do Funil"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="9" strokeWidth="2"/>
                          <circle cx="12" cy="12" r="5" strokeWidth="2"/>
                          <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
                        </svg>
                      </button>
                      <button
                        onClick={() => setFunnelDrawer('metas')}
                        className="p-2 text-[#0082c4] hover:bg-slate-100 rounded-lg transition"
                        title="Metas do Funil"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="9" strokeWidth="2"/>
                          <circle cx="12" cy="12" r="5" strokeWidth="2"/>
                          <circle cx="12" cy="12" r="1.5" fill="currentColor"/>
                        </svg>
                      </button>

                      <button
                        onClick={() => setFunnelDrawer('etapas')}
                        className="p-2 text-[#0082c4] hover:bg-slate-100 rounded-lg transition"
                        title="Etapas do Funil"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                        </svg>
                      </button>

                      <button
                        onClick={() => showToast('Central de Conhecimento e Ajuda')}
                        className="p-2 text-[#0082c4] hover:bg-slate-100 rounded-lg transition"
                        title="Ajuda"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* 2. FUNIL DE MARKETING E VENDAS COM CARDS E CONECTORES DE SETA */}
                  <div className="flex items-center gap-3 w-full pt-1">
                    
                    {/* Card 1: VISITANTES */}
                    <div
                      onClick={() => setActiveFunnelStage('visitantes')}
                      className={`flex-1 rounded-2xl p-6 transition cursor-pointer relative min-h-[144px] flex flex-col justify-between ${
                        activeFunnelStage === 'visitantes'
                          ? 'bg-[#00c5ff] text-[#002238] shadow-md ring-2 ring-[#00c5ff]'
                          : 'bg-[#eef2f6] text-[#002238] hover:bg-[#e4ebf2]'
                      }`}
                    >
                      <div className={`text-xs font-bold uppercase tracking-wider text-center ${activeFunnelStage === 'visitantes' ? 'text-[#002238]' : 'text-slate-500'}`}>
                        VISITANTES
                      </div>
                      <div className="text-4xl font-black text-[#002238] text-center my-1 tracking-tight">
                        197
                      </div>
                      <div className={`text-xs font-bold flex items-center justify-center space-x-1 ${activeFunnelStage === 'visitantes' ? 'text-[#064e3b]' : 'text-emerald-600'}`}>
                        <span>↑ 2.088,89% (188)</span>
                      </div>
                    </div>

                    {/* Conector Flecha 1 */}
                    <div className="relative shrink-0 flex items-center">
                      <div className="bg-black text-white text-xs font-extrabold px-3 py-1.5 rounded-l flex items-center shadow-md">
                        46%
                      </div>
                      <div className="w-0 h-0 border-y-[13px] border-y-transparent border-l-[10px] border-l-black"></div>
                    </div>

                    {/* Card 2: LEADS (ATIVO / SELECIONADO NO SCREENSHOT REAL) */}
                    <div
                      onClick={() => setActiveFunnelStage('leads')}
                      className={`flex-1 rounded-2xl p-6 transition cursor-pointer relative min-h-[144px] flex flex-col justify-between ${
                        activeFunnelStage === 'leads'
                          ? 'bg-[#00c5ff] text-[#002238] shadow-md ring-2 ring-[#00c5ff]'
                          : 'bg-[#eef2f6] text-[#002238] hover:bg-[#e4ebf2]'
                      }`}
                    >
                      <div className={`text-xs font-bold uppercase tracking-wider text-center flex items-center justify-center space-x-1.5 ${activeFunnelStage === 'leads' ? 'text-[#002238]' : 'text-slate-500'}`}>
                        <span>LEADS</span>
                        <span className="w-3.5 h-3.5 rounded-full bg-black text-white flex items-center justify-center text-[9px] font-bold">i</span>
                      </div>
                      <div className="text-4xl font-black text-[#002238] text-center my-1 tracking-tight">
                        91
                      </div>
                      <div className={`text-xs font-bold flex items-center justify-center space-x-1 ${activeFunnelStage === 'leads' ? 'text-[#064e3b]' : 'text-emerald-600'}`}>
                        <span>↑ 9.000,00% (90)</span>
                      </div>
                    </div>

                    {/* Card 3: LEADS QUALIFICADOS (Configurável via Gaveta) */}
                    {funnelStagesConfig.leadsQualificados && (
                      <>
                        <div className="relative shrink-0 flex items-center">
                          <div className="bg-black text-white text-xs font-extrabold px-3 py-1.5 rounded-l flex items-center shadow-md">
                            32%
                          </div>
                          <div className="w-0 h-0 border-y-[13px] border-y-transparent border-l-[10px] border-l-black"></div>
                        </div>
                        <div
                          onClick={() => setActiveFunnelStage('leadsQualificados')}
                          className={`flex-1 rounded-2xl p-6 transition cursor-pointer relative min-h-[144px] flex flex-col justify-between ${
                            activeFunnelStage === 'leadsQualificados'
                              ? 'bg-[#00c5ff] text-[#002238] shadow-md ring-2 ring-[#00c5ff]'
                              : 'bg-[#eef2f6] text-[#002238] hover:bg-[#e4ebf2]'
                          }`}
                        >
                          <div className="text-xs font-bold uppercase tracking-wider text-center text-slate-500">
                            LEADS QUALIFICADOS
                          </div>
                          <div className="text-4xl font-black text-[#002238] text-center my-1 tracking-tight">
                            29
                          </div>
                          <div className="text-xs font-bold text-emerald-600 text-center">
                            ↑ 120% (15)
                          </div>
                        </div>
                      </>
                    )}

                    {/* Card 4: OPORTUNIDADES (Configurável via Gaveta) */}
                    {funnelStagesConfig.oportunidades && (
                      <>
                        <div className="relative shrink-0 flex items-center">
                          <div className="bg-black text-white text-xs font-extrabold px-3 py-1.5 rounded-l flex items-center shadow-md">
                            2,2%
                          </div>
                          <div className="w-0 h-0 border-y-[13px] border-y-transparent border-l-[10px] border-l-black"></div>
                        </div>
                        <div
                          onClick={() => setActiveFunnelStage('oportunidades')}
                          className={`flex-1 rounded-2xl p-6 transition cursor-pointer relative min-h-[144px] flex flex-col justify-between ${
                            activeFunnelStage === 'oportunidades'
                              ? 'bg-[#00c5ff] text-[#002238] shadow-md ring-2 ring-[#00c5ff]'
                              : 'bg-[#eef2f6] text-[#002238] hover:bg-[#e4ebf2]'
                          }`}
                        >
                          <div className="text-xs font-bold uppercase tracking-wider text-center text-slate-500">
                            OPORTUNIDADES
                          </div>
                          <div className="text-4xl font-black text-[#002238] text-center my-1 tracking-tight">
                            2
                          </div>
                          <div className="text-xs font-bold text-emerald-600 text-center">
                            ↑ 100% (1)
                          </div>
                        </div>
                      </>
                    )}

                    {/* Card 5: VENDAS (Configurável via Gaveta) */}
                    {funnelStagesConfig.vendas && (
                      <>
                        <div className="relative shrink-0 flex items-center">
                          <div className="bg-black text-white text-xs font-extrabold px-3 py-1.5 rounded-l flex items-center shadow-md">
                            0,0%
                          </div>
                          <div className="w-0 h-0 border-y-[13px] border-y-transparent border-l-[10px] border-l-black"></div>
                        </div>
                        <div
                          onClick={() => setActiveFunnelStage('vendas')}
                          className={`flex-1 rounded-2xl p-6 transition cursor-pointer relative min-h-[144px] flex flex-col justify-between ${
                            activeFunnelStage === 'vendas'
                              ? 'bg-[#00c5ff] text-[#002238] shadow-md ring-2 ring-[#00c5ff]'
                              : 'bg-[#eef2f6] text-[#002238] hover:bg-[#e4ebf2]'
                          }`}
                        >
                          <div className="text-xs font-bold uppercase tracking-wider text-center text-slate-500">
                            VENDAS
                          </div>
                          <div className="text-4xl font-black text-[#002238] text-center my-1 tracking-tight">
                            0
                          </div>
                          <div className="text-xs font-bold text-slate-400 text-center">
                            — 0% (0)
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* 3. SUB-HEADER E GRÁFICO COMPARATIVO DIÁRIO */}
                  <div className="pt-2">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-base font-bold text-[#002238]">
                        {activeFunnelStage === 'leads' ? '27 novos leads' : '45 novos visitantes'}
                      </div>
                      <button
                        onClick={() => navigateTo('leads')}
                        className="text-sm font-semibold text-[#0082c4] hover:underline flex items-center space-x-1"
                      >
                        <span>Mais detalhes de seus Leads</span>
                      </button>
                    </div>

                    {/* Gráfico SVG de Linha Temporal Suavizada (Spline) */}
                    <div className="w-full bg-white border border-slate-100 rounded-2xl p-5 pt-8 relative shadow-2xs">
                      <div className="relative w-full h-[260px]">
                        <svg viewBox="0 0 1000 240" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.22" />
                              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.0" />
                            </linearGradient>
                            <linearGradient id="grayGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.12" />
                              <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.0" />
                            </linearGradient>
                          </defs>

                          {/* Linhas de Grade Horizontais Y: 0, 32, 64, 95, 127 */}
                          <line x1="45" y1="15" x2="980" y2="15" stroke="#f1f5f9" strokeWidth="1" />
                          <text x="35" y="19" textAnchor="end" fontSize="11" fill="#94a3b8" fontFamily="sans-serif">127</text>

                          <line x1="45" y1="65" x2="980" y2="65" stroke="#f1f5f9" strokeWidth="1" />
                          <text x="35" y="69" textAnchor="end" fontSize="11" fill="#94a3b8" fontFamily="sans-serif">95</text>

                          <line x1="45" y1="115" x2="980" y2="115" stroke="#f1f5f9" strokeWidth="1" />
                          <text x="35" y="119" textAnchor="end" fontSize="11" fill="#94a3b8" fontFamily="sans-serif">64</text>

                          <line x1="45" y1="165" x2="980" y2="165" stroke="#f1f5f9" strokeWidth="1" />
                          <text x="35" y="169" textAnchor="end" fontSize="11" fill="#94a3b8" fontFamily="sans-serif">32</text>

                          <line x1="45" y1="215" x2="980" y2="215" stroke="#e2e8f0" strokeWidth="1" />
                          <text x="35" y="219" textAnchor="end" fontSize="11" fill="#94a3b8" fontFamily="sans-serif">0</text>

                          {/* Linha de Meta Horizontal (Verde) */}
                          <line x1="45" y1="58" x2="980" y2="58" stroke="#22c55e" strokeWidth="2.5" />

                          {/* Curva de Outubro (Tracejada Cinza cobrindo o mês todo) */}
                          <path
                            d="M 45 215 Q 150 215, 300 215 T 580 180 T 700 115 T 800 115 T 900 20 T 980 15 L 980 215 L 45 215 Z"
                            fill="url(#grayGradient)"
                          />
                          <path
                            d="M 45 215 Q 150 215, 300 215 T 580 180 T 700 115 T 800 115 T 900 20 T 980 15"
                            fill="none"
                            stroke="#94a3b8"
                            strokeWidth="2"
                            strokeDasharray="4,4"
                          />

                          {/* Linha Vertical Pontilhada de "Ontem: 16/11" no dia 16 */}
                          <line x1="540" y1="20" x2="540" y2="215" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3,3" />

                          {/* Curva de Novembro (Mês Atual - Roxa até o dia 16) */}
                          <path
                            d="M 45 215 L 340 215 Q 370 210, 400 195 T 450 110 T 510 110 T 540 70 L 540 215 L 45 215 Z"
                            fill="url(#purpleGradient)"
                          />
                          <path
                            d="M 45 215 L 340 215 Q 370 210, 400 195 T 450 110 T 510 110 T 540 70"
                            fill="none"
                            stroke="#8b5cf6"
                            strokeWidth="3"
                          />

                          {/* Ponto de destaque no topo da curva do dia 16 */}
                          <circle cx="540" cy="70" r="4.5" fill="#8b5cf6" stroke="#ffffff" strokeWidth="2" />
                        </svg>

                        {/* Tag Flutuante "Ontem: 16/11" */}
                        <div className="absolute top-0 left-[54%] -translate-x-1/2 bg-white/95 px-2 py-0.5 rounded text-[11px] font-bold text-[#002238] shadow-xs border border-slate-200">
                          Ontem: 16/11
                        </div>
                      </div>

                      {/* Eixo X com Dias do Mês */}
                      <div className="flex justify-between pl-10 pr-3 text-[10px] text-slate-400 mt-2 font-mono">
                        <span>01/11</span><span>02</span><span>03</span><span>04</span><span>05</span><span>06</span><span>07</span><span>08/11</span><span>09</span><span>10</span><span>11</span><span>12</span><span>13</span><span>14</span><span>15/11</span><span className="font-bold text-[#002238]">16</span><span>17</span><span>18</span><span>19</span><span>20</span><span>21</span><span>22/11</span><span>23</span><span>24</span><span>25</span><span>26</span><span>27</span><span>28</span><span>29/11</span><span>30</span>
                      </div>

                      {/* Legenda do Gráfico */}
                      <div className="flex items-center justify-center space-x-8 mt-5 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-600">
                        <div className="flex items-center space-x-2">
                          <span className="w-4 h-0.5 bg-emerald-500 rounded"></span>
                          <span>Meta</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="w-4 h-0.5 border-b border-dashed border-slate-400"></span>
                          <span>Outubro</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="w-4 h-0.5 bg-purple-600 rounded"></span>
                          <span>Novembro</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 4. CARROSSEL DE ÚLTIMAS CONVERSÕES DE LEADS */}
                  <div className="pt-4">
                    <div className="flex items-center justify-between mb-3">
                      <h2 className="text-2xl font-bold text-[#002238]">Últimas conversões de Leads</h2>
                    </div>

                    {/* Cards Horizontais dos Leads Dinâmicos */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                      {leads.slice(0, 6).map((l) => (
                        <div
                          key={l.id}
                          onClick={() => { setSelectedLeadId(l.id); navigateTo('lead-detail'); }}
                          className="bg-white border border-slate-200 rounded-xl p-3.5 hover:shadow-md transition cursor-pointer hover:border-[#00c5ff] flex flex-col justify-between group min-h-[135px]"
                        >
                          <div>
                            <div className="text-xs font-bold text-[#0077b6] group-hover:underline truncate" title={l.name}>
                              {l.name}
                            </div>
                            <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                              Cargo: {l.jobTitle || '-'}
                            </div>
                            <div className="text-[10px] text-slate-600 font-mono bg-slate-50 p-1 rounded mt-2 truncate" title={l.lastEvent || 'conversao-geral'}>
                              {l.lastEvent || 'conversao-geral'}
                            </div>
                          </div>
                          <div className="text-[10px] text-slate-400 mt-2 pt-2 border-t border-slate-100 flex items-center justify-between">
                            <span>{l.lastConversion || 'Agora'}</span>
                            <span className="font-bold text-emerald-600">{l.score} pts</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Paginação do Carrossel */}
                    <div className="flex items-center justify-between mt-3 text-xs text-slate-500">
                      <div>Mostrando os últimos 50 Leads que converteram</div>
                      <div className="flex items-center space-x-4">
                        <button onClick={() => navigateTo('leads')} className="font-bold text-[#0082c4] hover:underline">
                          Visualizar todos
                        </button>
                        <div className="flex items-center space-x-1">
                          <button onClick={() => showToast('Página anterior')} className="px-2.5 py-1 border border-slate-200 rounded text-slate-400 hover:text-slate-700 bg-white shadow-2xs">&lt; Anterior</button>
                          <button onClick={() => showToast('Próxima página')} className="px-2.5 py-1 border border-slate-200 rounded text-slate-700 hover:bg-slate-50 bg-white shadow-2xs">Próximo &gt;</button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 5. WIDGETS EM DUAS COLUNAS: ÚLTIMA LANDING PAGE E ÚLTIMO EMAIL MARKETING */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
                    
                    {/* Card Esquerdo: Última Landing Page */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1.5">
                            <h2 className="text-lg font-bold text-[#002238]">Última Landing Page</h2>
                            <span className="text-slate-400 hover:text-slate-600 cursor-pointer text-xs" title="Ajuda">ℹ️</span>
                          </div>
                        </div>
                        <div className="mt-2">
                          <button
                            onClick={() => navigateTo('lps')}
                            className="text-base font-bold text-[#0082c4] hover:underline"
                          >
                            Telemedicina
                          </button>
                          <div className="text-xs text-slate-400 mt-0.5">Criada em 11/09/2026 às 10:28</div>
                        </div>

                        {/* Gráfico de Barras: Visitantes vs Leads */}
                        <div className="mt-6 flex items-end justify-center space-x-16 h-36 pb-4 border-b border-slate-100">
                          <div className="flex flex-col items-center">
                            <span className="text-xs font-bold text-purple-700 mb-1">3</span>
                            <div className="w-12 bg-purple-600 rounded-t-md h-28"></div>
                            <span className="text-xs text-slate-600 mt-2 font-medium">Visitantes</span>
                          </div>
                          <div className="flex flex-col items-center">
                            <span className="text-xs font-bold text-slate-400 mb-1">0</span>
                            <div className="w-12 bg-purple-200 rounded-t-md h-1.5"></div>
                            <span className="text-xs text-slate-600 mt-2 font-medium">Leads</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-slate-400 mt-4 pt-2">
                        <span>Última atualização: 17/11/2026 às 09:39</span>
                        <button onClick={() => navigateTo('lps')} className="font-semibold text-[#0082c4] hover:underline">
                          Ver todas as Landing Pages
                        </button>
                      </div>
                    </div>

                    {/* Card Direito: Último Email Marketing */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1.5">
                            <h2 className="text-lg font-bold text-[#002238]">Último Email Marketing</h2>
                            <span className="text-slate-400 hover:text-slate-600 cursor-pointer text-xs" title="Ajuda">ℹ️</span>
                          </div>
                        </div>
                        <div className="mt-2">
                          <button
                            onClick={() => navigateTo('emails')}
                            className="text-base font-bold text-[#0082c4] hover:underline"
                          >
                            Duplicado de Assembleia Geral 11/11
                          </button>
                          <div className="text-xs text-slate-400 mt-0.5">Criado em 12/11/2026 às 11:00</div>
                        </div>

                        {/* Gráfico Funil do Disparo de E-mail */}
                        <div className="mt-6 flex items-end justify-between px-4 h-36 pb-4 border-b border-slate-100">
                          <div className="flex flex-col items-center flex-1">
                            <span className="text-xs font-bold text-slate-700 mb-1">22.9 mil</span>
                            <div className="w-7 bg-purple-600 rounded-t-xs h-28"></div>
                            <span className="text-[11px] text-slate-600 mt-2 font-medium">Enviados</span>
                          </div>
                          <div className="flex flex-col items-center flex-1">
                            <span className="text-xs font-bold text-slate-700 mb-1">98%</span>
                            <div className="w-7 bg-purple-600 rounded-t-xs h-28"></div>
                            <span className="text-[11px] text-slate-600 mt-2 font-medium">Entregues</span>
                          </div>
                          <div className="flex flex-col items-center flex-1">
                            <span className="text-xs font-bold text-purple-700 mb-1">12%</span>
                            <span className="text-[9px] text-slate-400 mb-0.5">3.535</span>
                            <div className="w-7 bg-purple-500 rounded-t-xs h-12"></div>
                            <span className="text-[11px] text-slate-600 mt-2 font-medium">Abertos</span>
                          </div>
                          <div className="flex flex-col items-center flex-1">
                            <span className="text-xs font-bold text-purple-700 mb-1">1%</span>
                            <span className="text-[9px] text-slate-400 mb-0.5">30</span>
                            <div className="w-7 bg-purple-400 rounded-t-xs h-4"></div>
                            <span className="text-[11px] text-slate-600 mt-2 font-medium">Clicados</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-slate-400 mt-4 pt-2">
                        <span>Última atualização: 17/11/2026 às 13:00</span>
                        <button onClick={() => navigateTo('emails')} className="font-semibold text-[#0082c4] hover:underline">
                          Ver todos os emails
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* 6. TABELA: PÁGINAS MAIS ACESSADAS */}
                  <div className="pt-6 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start pb-8">
                    <div>
                      <h2 className="text-2xl font-bold text-[#002238]">Páginas mais acessadas</h2>
                      <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                        Páginas com o código de monitoramento instalado.
                      </p>
                    </div>

                    <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="border-b border-slate-200 text-xs font-bold text-slate-400 uppercase tracking-wider">
                            <th className="pb-3 font-semibold">PÁGINAS</th>
                            <th className="pb-3 font-semibold text-right flex items-center justify-end space-x-1">
                              <span>VISUALIZAÇÕES</span>
                              <span className="w-3.5 h-3.5 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-[9px] font-bold">i</span>
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm">
                          {[
                            { page: '/assembleiageral', var: '↑ 4,00%', views: '164' },
                            { page: '/encontrocontabilidades', var: '', views: '89' },
                            { page: '/consultoria-juridica', var: '↑ 500,00%', views: '6' },
                            { page: '/descarte-de-pilhas-e-baterias', var: '', views: '5' },
                            { page: '/dr-comercio', var: '↑ 100,00%', views: '4' },
                          ].map((row) => (
                            <tr key={row.page} className="hover:bg-slate-50/70 transition">
                              <td className="py-3.5 font-bold text-[#002238]">
                                {row.page}
                              </td>
                              <td className="py-3.5 text-right font-bold text-[#002238] space-x-2">
                                {row.var && (
                                  <span className="text-xs font-bold text-emerald-600 mr-2">{row.var}</span>
                                )}
                                <span>{row.views}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>

                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                        <button
                          onClick={() => showToast('Abrindo relatório analítico completo de páginas')}
                          className="font-bold text-[#0082c4] hover:underline flex items-center space-x-2"
                        >
                          <span className="text-amber-500 font-bold">📊</span>
                          <span>Visualizar relatório completo</span>
                        </button>
                        <div className="text-[11px] text-slate-400 max-w-md text-right leading-relaxed">
                          Últimos dados recebidos do Google Analytics em 16/11/2026 · Caso não haja novos dados disponíveis, esta será a última atualização visível.
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              )}

{/* TELA: LANDING PAGES (LISTAGEM COM AÇÕES 100% FUNCIONAIS) */}
              {/* ======================================================== */}
              {/* TELA 1: LISTAGEM OFICIAL DE LANDING PAGES (/landing-pages 1:1) */}
              {/* ======================================================== */}
              {currentRoute === 'lps' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  {/* Cabeçalho Oficial 1:1 com Imagem 3 do RD Station */}
                  <div className="flex items-center justify-between pb-2">
                    <div>
                      <div className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-1">CONVERSÃO</div>
                      <h1 className="text-3xl font-extrabold text-[#1F2D30] tracking-tight">Landing Pages</h1>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => {
                          const newLp = {
                            id: `lp-${Date.now()}`,
                            title: 'Nova Landing Page',
                            slug: `nova-landing-page-${Date.now()}`,
                            subdomain: 'conteudo.sincomercioguarulhos.com.br',
                            visitors: 0,
                            conversions: 0,
                            rate: '0,00%',
                            status: 'Rascunho',
                            date: 'Agora',
                            themeColor: '#002D62',
                            eventTag: 'NOVO EVENTO',
                            headline: 'Título da sua Landing Page de Alta Conversão',
                            eventDate: 'Data a definir',
                            eventTime: '14h00',
                            eventLocation: 'Sincomércio Guarulhos',
                            eventNotice: 'Inscreva-se para garantir sua vaga.',
                            ctaText: 'FAZER INSCRIÇÃO',
                            formTitle: 'Faça sua inscrição!',
                            formSubtitle: 'VAGAS LIMITADAS',
                            formNotice: 'Garanta sua vaga',
                            channels: [],
                            leadsList: [],
                            addedBlocks: []
                          };
                          setLandingPages([newLp, ...landingPages]);
                          setSelectedLp(newLp);
                          navigateTo('lp-editor');
                          showToast('Nova Landing Page criada! Abrindo o editor.');
                        }}
                        className="bg-[#0080a7] hover:bg-[#006e8f] text-white font-bold px-5 py-2.5 rounded-lg text-sm transition flex items-center space-x-2 shadow-sm cursor-pointer"
                      >
                        <span className="text-base font-black">+</span>
                        <span>Criar Landing Page</span>
                      </button>
                    </div>
                  </div>

                  {/* Tabela Oficial de Landing Pages (1:1 com a Imagem 3) */}
                  <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#FAFBFB] border-b border-slate-200 font-bold text-slate-500 uppercase text-[11px] tracking-wider">
                        <tr>
                          <th className="py-4 px-6">NOME DA LANDING PAGE</th>
                          <th className="py-4 px-4">STATUS</th>
                          <th className="py-4 px-4">VISITANTES</th>
                          <th className="py-4 px-4">CONVERSÕES</th>
                          <th className="py-4 px-4">TAXA DE CONVERSÃO</th>
                          <th className="py-4 px-6 text-right">AÇÕES</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {landingPages.map((lp) => (
                          <tr key={lp.id} className="hover:bg-slate-50/80 transition">
                            {/* Nome da Landing Page e URL */}
                            <td className="py-4 px-6">
                              <div>
                                <button
                                  onClick={() => {
                                    setSelectedLp(lp);
                                    navigateTo('lp-details');
                                  }}
                                  className="font-bold text-[13px] text-[#0077b6] hover:underline text-left cursor-pointer"
                                  title="Ver estatísticas detalhadas"
                                >
                                  {lp.title}
                                </button>
                                <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                                  /{lp.slug || lp.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}
                                </div>
                              </div>
                            </td>

                            {/* Status */}
                            <td className="py-4 px-4">
                              <span className={`text-[11px] font-extrabold px-3 py-1 rounded-full border ${
                                lp.status === 'Publicada' || lp.status === 'PUBLICADA'
                                  ? 'bg-[#E1F7EC] text-[#0E8A4C] border-emerald-200'
                                  : 'bg-slate-100 text-slate-600 border-slate-200'
                              }`}>
                                {lp.status === 'Publicada' || lp.status === 'PUBLICADA' ? 'PUBLICADA' : 'RASCUNHO'}
                              </span>
                            </td>

                            {/* Visitantes */}
                            <td className="py-4 px-4 font-semibold text-slate-700 text-sm">
                              {typeof lp.visitors === 'number' ? lp.visitors.toLocaleString('pt-BR') : lp.visitors}
                            </td>

                            {/* Conversões */}
                            <td className="py-4 px-4 font-extrabold text-[#0E8A4C] text-sm">
                              {typeof lp.conversions === 'number' ? lp.conversions.toLocaleString('pt-BR') : lp.conversions}
                            </td>

                            {/* Taxa de Conversão */}
                            <td className="py-4 px-4 font-bold text-slate-700 text-sm">
                              {lp.rate || '0,00%'}
                            </td>

                            {/* Ações: Ver, Editar, Duplicar, Excluir (1:1 com a Imagem 3) */}
                            <td className="py-4 px-6 text-right whitespace-nowrap">
                              <div className="flex items-center justify-end space-x-2">
                                <button
                                  onClick={() => {
                                    setSelectedLp(lp);
                                    setModalOpen('lp-preview');
                                  }}
                                  className="px-3.5 py-1.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold rounded-md transition cursor-pointer text-xs shadow-2xs"
                                  title="Pré-visualizar Landing Page"
                                >
                                  Ver
                                </button>

                                <button
                                  onClick={() => {
                                    setSelectedLp(lp);
                                    navigateTo('lp-editor');
                                  }}
                                  className="px-3.5 py-1.5 bg-white hover:bg-sky-50 border border-slate-200 text-[#0077b6] font-bold rounded-md transition cursor-pointer text-xs shadow-2xs"
                                  title="Abrir no Editor Visual do RD Station"
                                >
                                  Editar
                                </button>

                                <button
                                  onClick={() => {
                                    const duplicated = {
                                      ...lp,
                                      id: `lp-copy-${Date.now()}`,
                                      title: `${lp.title} (Cópia)`,
                                      slug: `${lp.slug || 'lp'}-copia`,
                                      visitors: 0,
                                      conversions: 0,
                                      rate: '0,00%',
                                      status: 'Publicada',
                                      date: 'Agora'
                                    };
                                    setLandingPages([duplicated, ...landingPages]);
                                    showToast(`Landing Page "${lp.title}" duplicada com sucesso!`);
                                  }}
                                  className="p-1.5 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-700 transition cursor-pointer text-sm"
                                  title="Duplicar Landing Page"
                                >
                                  📋
                                </button>

                                <button
                                  onClick={() => {
                                    if (confirm(`Deseja realmente excluir a landing page "${lp.title}"?`)) {
                                      setLandingPages(landingPages.filter(item => item.id !== lp.id));
                                      showToast(`Landing Page "${lp.title}" excluída.`);
                                    }
                                  }}
                                  className="p-1.5 hover:bg-red-50 rounded text-red-400 hover:text-red-600 transition cursor-pointer text-sm"
                                  title="Excluir Landing Page"
                                >
                                  🗑
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              

              {/* ======================================================== */}
              {/* TELA 2: DETALHES E ESTATÍSTICAS DA LP (/landing-pages/9103501 1:1) */}
              {/* ======================================================== */}
              {currentRoute === 'lp-details' && selectedLp && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800 relative">
                  {/* Breadcrumb de Retorno */}
                  <div>
                    <button
                      onClick={() => navigateTo('lps')}
                      className="text-xs font-bold text-[#008299] hover:underline flex items-center space-x-1 cursor-pointer"
                    >
                      <span>←</span>
                      <span>Landing Pages</span>
                    </button>
                  </div>

                  {/* Header da Landing Page */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                    <div className="space-y-1.5">
                      <div className="flex items-center space-x-3">
                        <h1 className="text-2xl font-extrabold text-[#1F2D30]">{selectedLp.title}</h1>
                        <span className="bg-[#E1F7EC] text-[#0E8A4C] text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-emerald-200">
                          {selectedLp.status || 'PUBLICADA'}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs">
                        <a
                          href={`https://${selectedLp.subdomain || 'conteudo.sincomercioguarulhos.com.br'}/${selectedLp.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => { e.preventDefault(); setModalOpen('lp-preview'); }}
                          className="font-mono bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1 rounded-full transition"
                        >
                          https://{selectedLp.subdomain || 'conteudo.sincomercioguarulhos.com.br'}/{selectedLp.slug}
                        </a>
                      </div>
                      <div className="text-[11px] text-slate-400">
                        identificador: <strong className="text-slate-600 font-mono">{selectedLp.slug}</strong> · Alterada em: {selectedLp.date}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2.5">
                      {/* Menu de mais opções */}
                      <button
                        onClick={() => setLpDrawerOpen('mais_info')}
                        className="w-9 h-9 rounded-full bg-[#D7F4FA] hover:bg-sky-200 text-[#008299] flex items-center justify-center font-bold text-lg transition cursor-pointer"
                        title="Mais informações"
                      >
                        ⋮
                      </button>

                      {/* Botão Teste A/B */}
                      <button
                        onClick={() => setLpDrawerOpen('teste_ab')}
                        className="bg-[#D7F4FA] hover:bg-sky-200 text-[#008299] font-bold px-3.5 py-2 rounded-full text-xs transition flex items-center space-x-1.5 cursor-pointer shadow-2xs"
                      >
                        <span>🧪</span>
                        <span>Teste A/B</span>
                      </button>

                      {/* Botão Pré-visualizar */}
                      <button
                        onClick={() => setModalOpen('lp-preview')}
                        className="bg-[#D7F4FA] hover:bg-sky-200 text-[#008299] font-bold px-3.5 py-2 rounded-full text-xs transition flex items-center space-x-1.5 cursor-pointer shadow-2xs"
                      >
                        <span>👁</span>
                        <span>Pré-visualizar</span>
                      </button>

                      {/* Botão Editar Landing Page */}
                      <button
                        onClick={() => navigateTo('lp-editor')}
                        className="bg-[#0C3243] hover:bg-slate-900 text-white font-bold px-5 py-2 rounded-lg text-xs transition flex items-center space-x-1.5 shadow-sm cursor-pointer"
                      >
                        <span>✎</span>
                        <span>Editar Landing Page</span>
                      </button>
                    </div>
                  </div>

                  {/* Abas: Dados consolidados vs Dispositivo */}
                  <div className="flex items-center space-x-6 border-b border-slate-200 text-xs font-bold text-slate-500">
                    <button
                      onClick={() => setLpDetailsTab('dados_consolidados')}
                      className={`pb-3 transition cursor-pointer ${
                        lpDetailsTab === 'dados_consolidados'
                          ? 'border-b-2 border-[#00A4B8] text-[#0C3243] font-extrabold'
                          : 'hover:text-slate-800'
                      }`}
                    >
                      Dados consolidados
                    </button>
                    <button
                      onClick={() => setLpDetailsTab('dispositivo')}
                      className={`pb-3 transition cursor-pointer ${
                        lpDetailsTab === 'dispositivo'
                          ? 'border-b-2 border-[#00A4B8] text-[#0C3243] font-extrabold'
                          : 'hover:text-slate-800'
                      }`}
                    >
                      Dados por dispositivo
                    </button>
                  </div>

                  {/* Big Numbers Funnel 1:1 Oficial RD Station */}
                  <div className="bg-white p-6 border border-slate-200 rounded-2xl shadow-2xs">
                    <div className="flex items-center justify-center max-w-2xl mx-auto">
                      {/* Card Visitantes */}
                      <div className="flex-1 bg-[#ECEEEF] rounded-xl p-6 text-center shadow-inner">
                        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Visitantes por Canal</div>
                        <div className="text-4xl font-extrabold text-[#1F2D30] mt-2">
                          {selectedLp.visitors || 63}
                        </div>
                      </div>

                      {/* Conector Seta Pentagonal de Conversão */}
                      <div className="relative z-10 -mx-3 flex items-center justify-center">
                        <div className="bg-black text-white text-xs font-extrabold px-3 py-1.5 rounded shadow-lg flex items-center space-x-1">
                          <span>{selectedLp.rate || '58%'}</span>
                          <span>▶</span>
                        </div>
                      </div>

                      {/* Card Leads */}
                      <div
                        onClick={() => setLpDrawerOpen('leads')}
                        className="flex-1 bg-[#00C1D7] text-white rounded-xl p-6 text-center shadow-md cursor-pointer hover:opacity-95 transition"
                        title="Clique para ver a lista de Leads"
                      >
                        <div className="text-[11px] font-bold opacity-90 uppercase tracking-wider">Leads</div>
                        <div className="text-4xl font-black mt-2">
                          {selectedLp.conversions || 37}
                        </div>
                        <div className="text-[10px] font-bold underline mt-1 opacity-90">Visualizar Leads →</div>
                      </div>
                    </div>
                  </div>

                  {/* Gráfico e Tabela de Canais de Aquisição */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <button
                        onClick={() => setLpDrawerOpen('leads')}
                        className="text-xs font-bold text-[#008299] hover:underline flex items-center space-x-1"
                      >
                        <span>Visualizar Leads ({selectedLp.conversions || 37})</span>
                        <span>→</span>
                      </button>

                      <div className="flex items-center space-x-3 text-xs">
                        <select className="border border-slate-300 rounded px-2.5 py-1 bg-white text-slate-700 font-medium">
                          <option>Visualizar por dia</option>
                          <option>Visualizar por semana</option>
                          <option>Visualizar por mês</option>
                        </select>

                        <div className="bg-slate-100 p-0.5 rounded-lg flex space-x-1">
                          <button
                            onClick={() => setLpDetailsChartType('bar')}
                            className={`px-3 py-1 rounded text-xs font-bold transition ${
                              lpDetailsChartType === 'bar' ? 'bg-[#0C3243] text-white' : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            Barras
                          </button>
                          <button
                            onClick={() => setLpDetailsChartType('line')}
                            className={`px-3 py-1 rounded text-xs font-bold transition ${
                              lpDetailsChartType === 'line' ? 'bg-[#0C3243] text-white' : 'text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            Linhas
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Gráfico SVG de Barras Diárias */}
                    <div className="h-56 w-full pt-4">
                      <svg viewBox="0 0 900 180" className="w-full h-full overflow-visible">
                        {/* Linhas de grade horizontal */}
                        <line x1="50" y1="20" x2="880" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                        <text x="40" y="24" fontSize="10" fill="#94a3b8" textAnchor="end">12</text>
                        <line x1="50" y1="60" x2="880" y2="60" stroke="#f1f5f9" strokeWidth="1" />
                        <text x="40" y="64" fontSize="10" fill="#94a3b8" textAnchor="end">8</text>
                        <line x1="50" y1="100" x2="880" y2="100" stroke="#f1f5f9" strokeWidth="1" />
                        <text x="40" y="104" fontSize="10" fill="#94a3b8" textAnchor="end">4</text>
                        <line x1="50" y1="140" x2="880" y2="140" stroke="#e2e8f0" strokeWidth="1" />
                        <text x="40" y="144" fontSize="10" fill="#94a3b8" textAnchor="end">0</text>

                        {/* Barras por dia de Novembro */}
                        {[
                          { day: '01', val1: 0, val2: 0 },
                          { day: '03', val1: 1, val2: 1 },
                          { day: '05', val1: 0, val2: 0 },
                          { day: '07', val1: 2, val2: 1 },
                          { day: '09', val1: 1, val2: 0 },
                          { day: '11', val1: 4, val2: 3 },
                          { day: '12', val1: 10, val2: 8 },
                          { day: '13', val1: 14, val2: 9 },
                          { day: '14', val1: 12, val2: 7 },
                          { day: '15', val1: 8, val2: 4 },
                          { day: '16', val1: 7, val2: 5 },
                          { day: '17', val1: 4, val2: 2 },
                        ].map((d, i) => {
                          const x = 70 + i * 66;
                          const h1 = d.val1 * 8;
                          const h2 = d.val2 * 8;
                          return (
                            <g key={d.day}>
                              <rect x={x} y={140 - h1} width="16" height={h1} rx="2" fill="#7c3aed" opacity="0.8" />
                              <rect x={x + 18} y={140 - h2} width="16" height={h2} rx="2" fill="#ec4899" opacity="0.8" />
                              <text x={x + 17} y="158" fontSize="10" fill="#64748b" textAnchor="middle">{d.day}/11</text>
                            </g>
                          );
                        })}
                      </svg>
                    </div>

                    {/* Legenda de Canais */}
                    <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-500 pt-3 border-t border-slate-100">
                      <div className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#7c3aed]"></span><span>Tráfego Direto</span></div>
                      <div className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#ec4899]"></span><span>Email Marketing</span></div>
                      <div className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#00A4B8]"></span><span>Referências</span></div>
                      <div className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]"></span><span>Redes Sociais</span></div>
                      <div className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#10b981]"></span><span>Busca Orgânica</span></div>
                    </div>

                    {/* Tabela de Canais Oficial */}
                    <div className="pt-4">
                      <h3 className="font-bold text-sm text-[#1F2D30] mb-3">Canais de Aquisição e Taxa de Conversão</h3>
                      <div className="border border-slate-200 rounded-xl overflow-hidden">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#FAFBFB] border-b border-slate-200 font-bold text-slate-600 uppercase text-[11px]">
                            <tr>
                              <th className="py-3 px-4">Canais</th>
                              <th className="py-3 px-4 text-center">Visitantes Únicos</th>
                              <th className="py-3 px-4 text-center">Leads</th>
                              <th className="py-3 px-4 text-right">Taxa de Conversões</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {[
                              { name: 'Tráfego Direto', desc: 'Endereço inserido diretamente no navegador', visitors: 48, leads: 33, rate: '69%' },
                              { name: 'Email', desc: 'Links em campanhas de email marketing', visitors: 7, leads: 2, rate: '29%' },
                              { name: 'Referências', desc: 'Sites ou páginas fora do domínio configurado', visitors: 6, leads: 1, rate: '17%' },
                              { name: 'Redes Sociais', desc: 'Links em redes sociais como Instagram, Facebook', visitors: 2, leads: 0, rate: '0%' },
                              { name: 'Busca Orgânica', desc: 'Mecanismos de busca do Google e Bing', visitors: 0, leads: 0, rate: '0%' },
                              { name: 'Mídia Paga', desc: 'Anúncios pagos no Google Ads e Meta Ads', visitors: 0, leads: 0, rate: '0%' },
                            ].map((ch) => (
                              <tr key={ch.name} className="hover:bg-slate-50">
                                <td className="py-3 px-4">
                                  <div className="font-bold text-slate-800">{ch.name}</div>
                                  <div className="text-[11px] text-slate-400">{ch.desc}</div>
                                </td>
                                <td className="py-3 px-4 text-center font-bold text-slate-700">{ch.visitors}</td>
                                <td className="py-3 px-4 text-center font-bold text-emerald-600">{ch.leads}</td>
                                <td className="py-3 px-4 text-right font-extrabold text-[#008299]">{ch.rate}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  {/* Gaveta Lateral Oficial: Lista de Leads (37 leads) */}
                  {lpDrawerOpen === 'leads' && (
                    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs animate-fadeIn" onClick={() => setLpDrawerOpen(null)}>
                      <div className="w-96 bg-white h-full shadow-2xl flex flex-col border-l border-slate-200" onClick={(e) => e.stopPropagation()}>
                        <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
                          <div>
                            <h4 className="font-extrabold text-base text-[#1F2D30]">Lista de Leads</h4>
                            <div className="text-xs text-slate-500 mt-0.5">LEADS: <strong>{selectedLp.conversions || 37}</strong></div>
                          </div>
                          <button onClick={() => setLpDrawerOpen(null)} className="text-slate-400 hover:text-slate-700 font-bold text-lg">✕</button>
                        </div>

                        <div className="flex-1 overflow-y-auto divide-y divide-slate-100 p-2">
                          {(selectedLp.leadsList || [
                            { name: 'Silas Ferreira da Silva', email: 'silas.rh@bmpbeneficios.com.br', company: 'BMP Utilidades Domésticas S/A', date: '17/11/2026 às 00:58' },
                            { name: 'Ana Paula Botelho', email: 'anapaula@botelhocontabil.com.br', company: 'Contabilidade Botelho & Associados', date: '16/11/2026 às 16:31' },
                            { name: 'Aline Dias Menandro Hashioko', email: 'aline@controllercondominios.com.br', company: 'Controller Administradora de Condominios Ltda', date: '16/11/2026 às 15:12' },
                            { name: 'Daniela Beatriz Souza', email: 'daniela.souza@guarulhoslog.com.br', company: 'Guarulhos Logística e Cargas', date: '16/11/2026 às 14:00' },
                            { name: 'Claudineia Paquiel', email: 'claudineia@rhpaquiel.com.br', company: 'Paquiel RH & Gestão', date: '15/11/2026 às 18:22' },
                            { name: 'Michelly Amanda Goularte', email: 'michelly@goularteassessoria.com.br', company: 'Goularte Assessoria Contábil', date: '15/11/2026 às 11:45' },
                          ]).map((ld, i) => (
                            <div
                              key={i}
                              onClick={() => {
                                setLpDrawerOpen(null);
                                navigateTo('leads');
                              }}
                              className="p-3 hover:bg-slate-50 rounded-lg cursor-pointer transition"
                            >
                              <div className="font-bold text-xs text-[#0077b6]">{ld.name}</div>
                              <div className="text-[11px] text-slate-500">{ld.email}</div>
                              <div className="text-[10px] text-slate-400 mt-1">{ld.company} · {ld.date}</div>
                            </div>
                          ))}
                        </div>

                        <div className="p-4 border-t border-slate-200 bg-slate-50">
                          <button
                            onClick={() => {
                              showToast('Mais 10 leads carregados.');
                            }}
                            className="w-full bg-[#D7F4FA] text-[#008299] text-xs font-bold py-2 rounded-lg hover:bg-sky-200 transition"
                          >
                            Carregar mais resultados
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Gaveta Lateral Oficial: Mais Informações */}
                  {lpDrawerOpen === 'mais_info' && (
                    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs animate-fadeIn" onClick={() => setLpDrawerOpen(null)}>
                      <div className="w-96 bg-white h-full shadow-2xl flex flex-col p-6 space-y-5 border-l border-slate-200" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                          <h4 className="font-extrabold text-base text-[#1F2D30]">Mais informações</h4>
                          <button onClick={() => setLpDrawerOpen(null)} className="text-slate-400 font-bold text-lg">✕</button>
                        </div>

                        <div className="space-y-4 text-xs text-slate-700">
                          <div>
                            <div className="text-slate-400 font-bold uppercase text-[10px]">Data de criação</div>
                            <div className="font-semibold text-slate-800 mt-0.5">06/04/2026 às 10:25</div>
                          </div>
                          <div>
                            <div className="text-slate-400 font-bold uppercase text-[10px]">Última atualização</div>
                            <div className="font-semibold text-slate-800 mt-0.5">{selectedLp.date}</div>
                          </div>
                          <div>
                            <div className="text-slate-400 font-bold uppercase text-[10px]">Identificador da conversão</div>
                            <div className="inline-block bg-slate-100 font-mono text-slate-700 px-2.5 py-1 rounded text-xs mt-1">
                              {selectedLp.slug}
                            </div>
                          </div>
                          <div>
                            <div className="text-slate-400 font-bold uppercase text-[10px]">Atividade no Lead Scoring</div>
                            <select className="w-full border border-slate-300 rounded-lg p-2 text-xs mt-1 bg-white">
                              <option>Sem regra para Lead Scoring</option>
                              <option>Conversões Topo de Funil (+15 pts)</option>
                              <option>Conversões Meio de Funil (+25 pts)</option>
                              <option>Conversões Fundo de Funil (+40 pts)</option>
                            </select>
                          </div>
                        </div>

                        <div className="pt-6 border-t border-slate-100">
                          <button onClick={() => setLpDrawerOpen(null)} className="w-full bg-[#0C3243] text-white text-xs font-bold py-2.5 rounded-lg">
                            Fechar
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Popover Oficial Teste A/B */}
                  {lpDrawerOpen === 'teste_ab' && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 animate-fadeIn" onClick={() => setLpDrawerOpen(null)}>
                      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 text-center space-y-4" onClick={(e) => e.stopPropagation()}>
                        <div className="w-16 h-16 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center text-3xl mx-auto">
                          🧪
                        </div>
                        <h3 className="text-lg font-extrabold text-[#1F2D30]">Aumente as chances de converter mais</h3>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          Crie uma variação com título, chamada ou cores diferentes. O tráfego será dividido 50/50 e você saberá qual versão gera mais Leads!
                        </p>
                        <div className="pt-2 flex items-center space-x-2">
                          <button onClick={() => setLpDrawerOpen(null)} className="flex-1 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-lg">
                            Cancelar
                          </button>
                          <button
                            onClick={() => {
                              setLpDrawerOpen(null);
                              showToast('Variação B criada com sucesso! Teste A/B em andamento.');
                            }}
                            className="flex-1 py-2 bg-[#0C3243] text-white text-xs font-bold rounded-lg hover:bg-slate-900"
                          >
                            Criar Teste A/B
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA 3: CATÁLOGO DE MODELOS DE LANDING PAGE (/landing-pages/nova) */}
              {/* ======================================================== */}
              {currentRoute === 'new-lp-page' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => navigateTo('lps')}
                        className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-slate-800 transition font-bold cursor-pointer"
                        title="Voltar para Landing Pages"
                      >
                        ← Voltar
                      </button>
                      <div>
                        <div className="text-xs text-slate-400 uppercase font-semibold">Conversão &gt; Nova Página</div>
                        <h1 className="text-2xl font-extrabold text-[#0C3243]">Escolha um Modelo de Landing Page</h1>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Buscar modelo de LP..."
                          value={lpTemplateSearch}
                          onChange={(e) => setLpTemplateSearch(e.target.value)}
                          className="pl-8 pr-3 py-1.5 border border-slate-300 rounded-lg text-xs focus:outline-none focus:border-[#00c5ff]"
                        />
                        <span className="absolute left-2.5 top-2 text-slate-400 text-xs">🔍</span>
                      </div>
                    </div>
                  </div>

                  {/* Filtro de Categorias */}
                  <div className="flex space-x-2 pb-2">
                    {[
                      { id: 'todas', label: 'Todos os Modelos' },
                      { id: 'eventos', label: 'Eventos & Cursos' },
                      { id: 'leads', label: 'Geração de Leads & E-books' },
                      { id: 'venda', label: 'Venda de Serviços & Benefícios' },
                    ].map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setLpTemplateCategory(cat.id)}
                        className={`px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                          lpTemplateCategory === cat.id
                            ? 'bg-[#0C3243] text-white shadow-xs'
                            : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>

                  {/* Catálogo de Modelos Visuais */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
                    {lpTemplatesCatalog
                      .filter(t => lpTemplateCategory === 'todas' || t.category === lpTemplateCategory || t.category === 'todas')
                      .filter(t => t.name.toLowerCase().includes(lpTemplateSearch.toLowerCase()))
                      .map((tpl) => (
                        <div
                          key={tpl.id}
                          className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between group"
                        >
                          <div
                            style={{ backgroundColor: tpl.color }}
                            className="h-44 p-6 flex flex-col justify-between text-white relative overflow-hidden"
                          >
                            <div className="flex items-center justify-between">
                              <span className="bg-white/20 backdrop-blur-xs text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                                {tpl.badge}
                              </span>
                              <span className="text-xs opacity-75">RD Marketing</span>
                            </div>

                            <div>
                              <div className="text-xs uppercase tracking-wide opacity-80 font-bold">Sincomércio Guarulhos</div>
                              <h3 className="font-extrabold text-base leading-tight mt-1 line-clamp-2">
                                {tpl.headline}
                              </h3>
                            </div>

                            <div className="pt-2">
                              <span className="bg-white text-slate-900 text-[10px] font-extrabold px-3 py-1 rounded-md shadow-xs inline-block">
                                {tpl.cta}
                              </span>
                            </div>
                          </div>

                          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                            <div>
                              <h4 className="font-bold text-sm text-[#0C3243] group-hover:text-[#0082c4] transition">
                                {tpl.name}
                              </h4>
                              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                                {tpl.desc}
                              </p>
                            </div>

                            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                              <button
                                onClick={() => {
                                  setSelectedLp({
                                    id: `lp-${Date.now()}`,
                                    title: tpl.headline,
                                    slug: tpl.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-'),
                                    visitors: 0,
                                    conversions: 0,
                                    rate: '0,00%',
                                    status: 'Publicada',
                                    date: 'Hoje',
                                    themeColor: tpl.color,
                                    ctaText: tpl.cta
                                  });
                                  setModalOpen('lp-preview');
                                }}
                                className="text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
                              >
                                Visualizar Exemplo
                              </button>

                              <button
                                onClick={() => {
                                  const newLpItem = {
                                    id: `lp-${Date.now()}`,
                                    title: tpl.name,
                                    slug: tpl.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-'),
                                    visitors: 1,
                                    conversions: 0,
                                    rate: '0,00%',
                                    status: 'Publicada',
                                    date: 'Hoje',
                                    themeColor: tpl.color,
                                    headline: tpl.headline,
                                    ctaText: tpl.cta
                                  };
                                  setLandingPages([newLpItem, ...landingPages]);
                                  setSelectedLp(newLpItem);
                                  navigateTo('lp-editor');
                                  showToast(`Landing Page "${newLpItem.title}" criada! Abrindo o editor visual.`);
                                }}
                                className="bg-[#0082c4] hover:bg-sky-700 text-white text-xs font-bold px-4 py-2 rounded-lg shadow-xs transition cursor-pointer"
                              >
                                Selecionar Modelo →
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA 4: EDITOR VISUAL OFICIAL 1:1 (/landing-pages/9103501/editar) */}
              {/* ======================================================== */}
              {currentRoute === 'forms' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-rd-grayText uppercase font-semibold">Conversão</div>
                      <h1 className="text-2xl font-extrabold text-rd-dark">Formulários Incorporáveis</h1>
                    </div>
                    <button
                      onClick={() => setModalOpen('new-form')}
                      className="bg-sky-800 text-white font-bold px-5 py-2 rounded-lg text-sm hover:bg-sky-900 transition flex items-center space-x-2 shadow"
                    >
                      <span>+ Criar Formulário</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {formsList.map((form) => (
                      <div key={form.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
                        <div className="text-xs text-slate-400 font-mono">ID: {form.id}</div>
                        <h3 className="font-bold text-base text-rd-dark">{form.title}</h3>
                        <div className="flex items-center justify-between text-xs text-slate-600 pt-2 border-t border-slate-100">
                          <span>Conversões: <strong className="text-emerald-600 font-extrabold">{form.conversions}</strong></span>
                          <span>Campos: <strong>{form.fieldsCount}</strong></span>
                        </div>
                        <button
                          onClick={() => {
                            navigator.clipboard?.writeText('<script src="http://localhost:3000/api/forms/' + form.id + '/embed.js"><' + '/script>');
                            showToast('Código embed copiado para a área de transferência!');
                          }}
                          className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold py-2 rounded-lg transition"
                        >
                          📋 Copiar Código de Incorporação
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA: POP-UPS */}
              {/* ======================================================== */}
              {currentRoute === 'popups' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-rd-grayText uppercase font-semibold">Conversão</div>
                      <h1 className="text-2xl font-extrabold text-rd-dark">Pop-ups</h1>
                    </div>
                    <button
                      onClick={() => {
                        setPopupsList([{ id: `pop-${Date.now()}`, title: 'Novo Pop-up de Promoção', trigger: 'Saída da Página', views: 0, conversions: 0, status: 'Ativo' }, ...popupsList]);
                        showToast('Novo Pop-up criado com sucesso!');
                      }}
                      className="bg-sky-800 text-white font-bold px-5 py-2 rounded-lg text-sm hover:bg-sky-900 transition flex items-center space-x-2 shadow"
                    >
                      <span>+ Criar Pop-up</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {popupsList.map((pop) => (
                      <div key={pop.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold uppercase">{pop.status}</span>
                          <span className="text-xs text-slate-400 font-medium">Gatilho: {pop.trigger}</span>
                        </div>
                        <h3 className="font-extrabold text-lg text-rd-dark">{pop.title}</h3>
                        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-center">
                          <div className="bg-slate-50 p-3 rounded-xl">
                            <div className="text-xs text-slate-500">Exibições</div>
                            <div className="text-lg font-bold text-rd-dark mt-1">{pop.views}</div>
                          </div>
                          <div className="bg-slate-50 p-3 rounded-xl">
                            <div className="text-xs text-slate-500">Conversões</div>
                            <div className="text-lg font-extrabold text-emerald-600 mt-1">{pop.conversions}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA: SEGMENTAÇÃO DE LEADS */}
              {/* ======================================================== */}
              {currentRoute === 'segmentacoes' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-rd-grayText uppercase font-semibold">Contatos</div>
                      <h1 className="text-2xl font-extrabold text-rd-dark">Segmentação de Leads</h1>
                    </div>
                    <button
                      onClick={() => navigateTo('segmentation-builder')}
                      className="bg-sky-800 text-white font-bold px-5 py-2 rounded-lg text-sm hover:bg-sky-900 transition flex items-center space-x-2 shadow"
                    >
                      <span>+ Criar Segmentação</span>
                    </button>
                  </div>

                  <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-rd-grayText uppercase">
                        <tr>
                          <th className="py-3 px-4">Nome da Lista de Segmentação</th>
                          <th className="py-3 px-4">Regra / Critério</th>
                          <th className="py-3 px-4">Total de Leads Qualificados</th>
                          <th className="py-3 px-4 text-right">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {segmentations.map((seg) => (
                          <tr key={seg.id} className="hover:bg-slate-50/80 transition">
                            <td className="py-3.5 px-4 font-bold text-sky-800 hover:underline cursor-pointer">
                              {seg.title}
                            </td>
                            <td className="py-3.5 px-4 text-xs font-mono text-slate-600 bg-slate-50/60 p-2 rounded">
                              {seg.criteria}
                            </td>
                            <td className="py-3.5 px-4 font-extrabold text-rd-dark">
                              {seg.count.toLocaleString('pt-BR')} leads
                            </td>
                            <td className="py-3.5 px-4 text-right space-x-2">
                              <button onClick={() => navigateTo('leads')} className="px-2.5 py-1 bg-sky-50 text-sky-800 hover:bg-sky-100 rounded text-xs font-bold">
                                Ver Leads
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA: LEAD SCORING OFICIAL (IDÊNTICO ÀS CAPTURAS DO RD) */}
              {/* ======================================================== */}
              {currentRoute === 'lead_scoring' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn">
                  <div>
                    <div className="flex items-center space-x-2">
                      <h1 className="text-2xl font-extrabold text-rd-dark">Lead Scoring</h1>
                      <span className="text-sky-600 text-sm cursor-pointer font-bold">❓</span>
                    </div>
                    <p className="text-xs text-rd-grayText mt-0.5">Configurar regras</p>
                  </div>

                  {/* Card Principal */}
                  <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm space-y-6">
                    
                    {/* Abas Chevron (Perfil vs Interesse) */}
                    <div className="flex items-center border border-sky-300 rounded-lg overflow-hidden w-fit text-sm font-bold">
                      <button
                        onClick={() => setLeadScoringTab('perfil')}
                        className={`px-8 py-2.5 transition flex items-center space-x-2 ${leadScoringTab === 'perfil' ? 'bg-[#1976D2] text-white shadow' : 'bg-white text-[#1976D2] hover:bg-sky-50'}`}
                      >
                        <span>Perfil</span>
                      </button>
                      <button
                        onClick={() => setLeadScoringTab('interesse')}
                        className={`px-8 py-2.5 transition flex items-center space-x-2 ${leadScoringTab === 'interesse' ? 'bg-[#1976D2] text-white shadow' : 'bg-white text-[#1976D2] hover:bg-sky-50'}`}
                      >
                        <span>Interesse</span>
                      </button>
                    </div>

                    {/* Conteúdo da Aba Perfil */}
                    {leadScoringTab === 'perfil' && (
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-2">
                        {/* Coluna Esquerda: Texto Explicativo Oficial */}
                        <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
                          <p>
                            Ao definir notas (de 1 a 10) para os termos mais eficazes das principais propriedades dos Leads, sua base será automaticamente dividida em quatro grupos: <strong>A, B, C e D</strong>, sendo os Leads do grupo "A" aqueles com melhor perfil para vendas.
                          </p>
                          <a href="#" onClick={(e) => { e.preventDefault(); showToast('Documentação de Lead Scoring do RD Station'); }} className="text-[#1976D2] font-bold hover:underline block">
                            Entenda como funciona
                          </a>
                        </div>

                        {/* Coluna Direita: Tabela de Propriedades com Sliders Azuis */}
                        <div className="lg:col-span-2 space-y-3 border-l border-slate-100 lg:pl-8">
                          <div className="flex items-center justify-between text-xs font-bold text-rd-grayText pb-2 border-b border-slate-100">
                            <span>Propriedade</span>
                            <span className="flex items-center space-x-1">
                              <span>Peso</span>
                              <span className="text-slate-400">ℹ</span>
                            </span>
                          </div>

                          {/* Linha Cargo */}
                          <div className="flex items-center justify-between py-2 border-b border-slate-50 text-sm">
                            <span className="text-[#1976D2] font-bold hover:underline cursor-pointer">Cargo</span>
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-2">
                                <div className="w-40 h-3 bg-sky-100 rounded-full overflow-hidden relative">
                                  <div className="h-full bg-[#1976D2] w-full rounded-full"></div>
                                </div>
                                <span className="text-base font-extrabold text-slate-700 w-12 text-right">100%</span>
                              </div>
                              <button onClick={() => showToast('Editando pesos de valores para Cargo')} className="px-3 py-1 border border-slate-300 rounded text-xs font-bold text-[#1976D2] hover:bg-sky-50 flex items-center space-x-1">
                                <span>Editar</span>
                                <span className="text-[10px]">▾</span>
                              </button>
                            </div>
                          </div>

                          {/* Linha Estado */}
                          <div className="flex items-center justify-between py-2 border-b border-slate-50 text-sm">
                            <span className="text-[#1976D2] font-bold hover:underline cursor-pointer">Estado</span>
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-2">
                                <div className="w-40 h-3 bg-slate-200 rounded-full overflow-hidden relative">
                                  <div className="h-full bg-[#1976D2] w-1/2 rounded-full"></div>
                                </div>
                                <span className="text-base font-extrabold text-slate-700 w-12 text-right">50%</span>
                              </div>
                              <button onClick={() => showToast('Editando pesos de valores para Estado')} className="px-3 py-1 border border-slate-300 rounded text-xs font-bold text-[#1976D2] hover:bg-sky-50 flex items-center space-x-1">
                                <span>Editar</span>
                                <span className="text-[10px]">▾</span>
                              </button>
                            </div>
                          </div>

                          {/* Linha Bairro */}
                          <div className="flex items-center justify-between py-2 border-b border-slate-50 text-sm">
                            <span className="text-[#1976D2] font-bold hover:underline cursor-pointer">Bairro</span>
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-2">
                                <div className="w-40 h-3 bg-slate-200 rounded-full overflow-hidden relative">
                                  <div className="h-full bg-[#1976D2] w-1/2 rounded-full"></div>
                                </div>
                                <span className="text-base font-extrabold text-slate-700 w-12 text-right">50%</span>
                              </div>
                              <button onClick={() => showToast('Editando pesos de valores para Bairro')} className="px-3 py-1 border border-slate-300 rounded text-xs font-bold text-[#1976D2] hover:bg-sky-50 flex items-center space-x-1">
                                <span>Editar</span>
                                <span className="text-[10px]">▾</span>
                              </button>
                            </div>
                          </div>

                          <div className="pt-2">
                            <button onClick={() => showToast('Adicionar nova propriedade ao Lead Scoring')} className="text-xs font-bold text-[#1976D2] hover:underline flex items-center space-x-1">
                              <span>+</span>
                              <span>Adicionar propriedade</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Conteúdo da Aba Interesse */}
                    {leadScoringTab === 'interesse' && (
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-2">
                        {/* Coluna Esquerda: Texto Oficial */}
                        <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
                          <p>
                            Toda vez que um Lead baixa determinado conteúdo de sua empresa, abre uma campanha de email ou completa um fluxo de automação, é possível adicionar um valor ao seu score e, dessa forma, medir o quanto esse Lead está interessado no seu produto ou serviço.
                          </p>
                          <p>
                            Crie os grupos com os materiais de conversão, campanhas ou fluxos de automação que possuem o mesmo valor. Toda vez que seu Lead efetuar alguma dessas atividades do grupo, um valor é acrescido à pontuação de interesse do Lead.
                          </p>
                          <a href="#" onClick={(e) => { e.preventDefault(); showToast('Documentação de Interesse'); }} className="text-[#1976D2] font-bold hover:underline block">
                            Entenda como funciona
                          </a>
                        </div>

                        {/* Coluna Direita: Grupos de Atividade Oficiais */}
                        <div className="lg:col-span-2 space-y-3 border-l border-slate-100 lg:pl-8">
                          <div className="text-xs font-bold text-rd-grayText pb-2 border-b border-slate-100">
                            Grupos de atividade
                          </div>

                          {/* Lista Dinâmica de Grupos de Atividade (Foto Oficial do RD) */}
                          <div className="space-y-2">
                            {interestGroups.map((group) => (
                              <div key={group.id} className="flex items-center justify-between py-2.5 px-3 rounded-lg border border-slate-100 hover:border-sky-200 hover:bg-sky-50/30 transition text-sm">
                                <div className="flex items-center space-x-3">
                                  <span className="text-base">{group.icon || '📄'}</span>
                                  <span
                                    onClick={() => { setEditingGroup(group); setModalOpen('edit-scoring-group'); }}
                                    className="font-bold text-sky-800 hover:underline cursor-pointer"
                                  >
                                    {group.name}
                                  </span>
                                </div>
                                <div className="flex items-center space-x-4">
                                  <span className="font-extrabold text-slate-700 text-xs bg-slate-100 px-2.5 py-1 rounded-md">{group.points} pontos</span>
                                  <button
                                    onClick={() => { setEditingGroup(group); setModalOpen('edit-scoring-group'); }}
                                    className="px-3 py-1 border border-slate-300 rounded text-xs font-bold text-[#1976D2] hover:bg-sky-50 flex items-center space-x-1"
                                  >
                                    <span>Editar</span><span className="text-[10px]">▾</span>
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="pt-2">
                            <button
                              onClick={() => setModalOpen('new-scoring-group')}
                              className="text-xs font-bold text-[#1976D2] hover:underline flex items-center space-x-1"
                            >
                              <span>+</span>
                              <span>Adicionar grupo</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Barra de Ações Inferior Oficial */}
                    <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                      <button onClick={() => navigateTo('dashboard')} className="text-xs font-bold text-[#1976D2] hover:underline">
                        Voltar
                      </button>
                      <div className="flex items-center space-x-3">
                        <button onClick={() => showToast('Regras de Lead Scoring salvas com sucesso!')} className="px-5 py-2 border border-slate-300 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50">
                          Salvar
                        </button>
                        <button onClick={() => { showToast('Regras salvas e aplicadas a toda a base!'); navigateTo('dashboard'); }} className="px-6 py-2 bg-[#1976D2] hover:bg-blue-700 text-white font-bold text-xs rounded-lg shadow">
                          {leadScoringTab === 'perfil' ? 'Salvar e avançar' : 'Salvar e sair'}
                        </button>
                      </div>
                    </div>

                    {/* Botão Flutuante Roxo Oficial "? Ajuda" do RD Station */}
                    <button
                      onClick={() => showToast('Central de Ajuda e Suporte Oficial RD Station')}
                      className="fixed bottom-6 right-6 z-40 bg-[#8A05BE] hover:bg-purple-800 text-white font-extrabold px-4 py-2.5 rounded-full shadow-2xl flex items-center space-x-2 transition"
                    >
                      <span className="bg-white/20 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold">?</span>
                      <span className="text-sm">Ajuda</span>
                    </button>

                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA: WHATSAPP */}
              {/* ======================================================== */}
              {currentRoute === 'whatsapp' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-rd-grayText uppercase font-semibold">Canais</div>
                      <h1 className="text-2xl font-extrabold text-rd-dark">WhatsApp Business Oficial</h1>
                    </div>
                    <button
                      onClick={() => showToast('Disparo em lote via WhatsApp iniciado com sucesso!')}
                      className="bg-emerald-600 text-white font-bold px-5 py-2 rounded-lg text-sm hover:bg-emerald-700 transition flex items-center space-x-2 shadow"
                    >
                      <span>💬 Novo Disparo em Lote</span>
                    </button>
                  </div>

                  <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-rd-grayText uppercase">
                        <tr>
                          <th className="py-3 px-4">Nome da Campanha WhatsApp</th>
                          <th className="py-3 px-4">Template Meta Aprovado</th>
                          <th className="py-3 px-4">Enviados</th>
                          <th className="py-3 px-4">Entregues</th>
                          <th className="py-3 px-4">Taxa de Leitura</th>
                          <th className="py-3 px-4">Data</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {whatsappCampaigns.map((wpp) => (
                          <tr key={wpp.id} className="hover:bg-slate-50/80 transition">
                            <td className="py-3.5 px-4 font-bold text-sky-800">{wpp.title}</td>
                            <td className="py-3.5 px-4 text-xs font-mono text-slate-600">{wpp.template}</td>
                            <td className="py-3.5 px-4 font-bold text-slate-700">{wpp.sent.toLocaleString('pt-BR')}</td>
                            <td className="py-3.5 px-4 font-extrabold text-emerald-600">{wpp.delivered}</td>
                            <td className="py-3.5 px-4 font-bold text-sky-800">{wpp.read}</td>
                            <td className="py-3.5 px-4 text-slate-500 text-xs">{wpp.date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA: BASE DE LEADS */}
              {/* ======================================================== */}
              {currentRoute === 'leads' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  {/* Cabeçalho Oficial 1:1 com RD Station */}
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <div className="flex items-center space-x-3">
                      <h1 className="text-3xl font-extrabold text-[#1F2D30] tracking-tight">Base de Leads</h1>
                      <span className="bg-sky-50 text-[#008299] border border-sky-200 font-extrabold text-xs px-2.5 py-1 rounded-full">
                        {leadsCount.toLocaleString('pt-BR')} Leads
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={handleExportCSV}
                        className="bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-bold px-4 py-2 rounded-lg text-xs transition flex items-center space-x-2 shadow-2xs cursor-pointer"
                        title="Exportar base completa para planilha CSV"
                      >
                        <span>📥</span>
                        <span>Exportar CSV</span>
                      </button>
                      <button
                        onClick={() => navigateTo('new-lead-page')}
                        className="bg-[#0080a7] hover:bg-[#006e8f] text-white font-bold px-5 py-2 rounded-lg text-xs transition flex items-center space-x-2 shadow-sm cursor-pointer"
                        title="Adicionar novo lead manualmente (/leads/novo)"
                      >
                        <span className="text-sm font-black">+</span>
                        <span>Inserir Lead</span>
                      </button>
                    </div>
                  </div>

                  {/* 4 Abas Superiores Oficiais do RD Station */}
                  <div className="border-b border-slate-200 flex items-center space-x-8 text-xs font-bold text-slate-500">
                    <button
                      onClick={() => setLeadsTab('leads')}
                      className={`pb-3 transition flex items-center space-x-2 cursor-pointer ${
                        leadsTab === 'leads'
                          ? 'border-b-2 border-[#00A4B8] text-[#0C3243] font-black'
                          : 'hover:text-slate-900'
                      }`}
                    >
                      <span>👥 Leads</span>
                      <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-[10px]">
                        {leads.length}
                      </span>
                    </button>

                    <button
                      onClick={() => setLeadsTab('empresas')}
                      className={`pb-3 transition flex items-center space-x-2 cursor-pointer ${
                        leadsTab === 'empresas'
                          ? 'border-b-2 border-[#00A4B8] text-[#0C3243] font-black'
                          : 'hover:text-slate-900'
                      }`}
                    >
                      <span>🏢 Empresas</span>
                      <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-[10px]">
                        {empresas.length}
                      </span>
                    </button>

                    <button
                      onClick={() => setLeadsTab('importacoes')}
                      className={`pb-3 transition flex items-center space-x-2 cursor-pointer ${
                        leadsTab === 'importacoes'
                          ? 'border-b-2 border-[#00A4B8] text-[#0C3243] font-black'
                          : 'hover:text-slate-900'
                      }`}
                    >
                      <span>📥 Importações</span>
                      <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-[10px]">
                        {importHistory.length}
                      </span>
                    </button>

                    <button
                      onClick={() => setLeadsTab('exportacoes')}
                      className={`pb-3 transition flex items-center space-x-2 cursor-pointer ${
                        leadsTab === 'exportacoes'
                          ? 'border-b-2 border-[#00A4B8] text-[#0C3243] font-black'
                          : 'hover:text-slate-900'
                      }`}
                    >
                      <span>📤 Exportações</span>
                      <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-[10px]">
                        {exportHistory.length}
                      </span>
                    </button>
                  </div>

                  {/* ======================================================== */}
                  {/* ABA 1: LISTAGEM DE LEADS COM FILTROS AVANÇADOS E TABELA */}
                  {/* ======================================================== */}
                  {leadsTab === 'leads' && (
                    <div className="space-y-4">
                      {/* Barra de Filtros Oficiais */}
                      <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-2xs space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
                          {/* Campo de Busca */}
                          <div className="relative">
                            <input
                              type="text"
                              placeholder="Buscar por nome, e-mail ou empresa..."
                              value={leadsSearch}
                              onChange={(e) => setLeadsSearch(e.target.value)}
                              className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:border-[#00A4B8]"
                            />
                            <span className="absolute left-2.5 top-2.5 text-slate-400">🔍</span>
                          </div>

                          {/* Filtro de Segmentações */}
                          <div>
                            <select
                              value={selectedSegmentFilter}
                              onChange={(e) => setSelectedSegmentFilter(e.target.value)}
                              className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-xs text-slate-700 font-medium focus:outline-none focus:border-[#00A4B8]"
                            >
                              <option value="todas">Segmentações (Todas)</option>
                              {segmentations.map(s => (
                                <option key={s.id} value={s.title}>{s.title}</option>
                              ))}
                            </select>
                          </div>

                          {/* Filtro de Lead Scoring */}
                          <div>
                            <select
                              value={selectedLeadScoringFilter}
                              onChange={(e) => setSelectedLeadScoringFilter(e.target.value)}
                              className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-xs text-slate-700 font-medium focus:outline-none focus:border-[#00A4B8]"
                            >
                              <option value="todos">Lead Scoring (Todos os Perfis)</option>
                              <option value="A">Perfil A (Excelente)</option>
                              <option value="B">Perfil B (Bom)</option>
                              <option value="C">Perfil C (Médio)</option>
                              <option value="D">Perfil D (Baixo)</option>
                            </select>
                          </div>

                          {/* Ordenação */}
                          <div>
                            <select
                              value={leadsSort}
                              onChange={(e) => setLeadsSort(e.target.value)}
                              className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-xs text-slate-700 font-bold focus:outline-none focus:border-[#00A4B8]"
                            >
                              <option value="recentes">Data da última conversão (Recentes)</option>
                              <option value="score">Maior Lead Scoring</option>
                              <option value="nome">Ordem Alfabética (A-Z)</option>
                            </select>
                          </div>
                        </div>

                        {/* Barra de Ações em Lote */}
                        <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                          <div className="flex items-center space-x-2 text-slate-600">
                            <span className="font-semibold">
                              {selectedLeadIds.length > 0
                                ? `${selectedLeadIds.length} lead(s) selecionado(s)`
                                : `Exibindo ${leads.length} contatos qualificados`}
                            </span>
                            {selectedLeadIds.length > 0 && (
                              <button
                                onClick={() => setSelectedLeadIds([])}
                                className="text-red-600 hover:underline font-bold ml-2 cursor-pointer"
                              >
                                Limpar seleção
                              </button>
                            )}
                          </div>

                          <div className="relative">
                            <button
                              onClick={() => setBulkActionsOpen(!bulkActionsOpen)}
                              className="px-3 py-1.5 border border-slate-300 hover:bg-slate-50 rounded-lg font-bold text-slate-700 flex items-center space-x-1.5 cursor-pointer shadow-2xs"
                            >
                              <span>Ações em lote</span>
                              <span>▾</span>
                            </button>

                            {bulkActionsOpen && (
                              <div className="absolute right-0 top-9 w-56 bg-white border border-slate-200 rounded-xl shadow-xl z-30 py-1.5 text-xs font-semibold animate-fadeIn">
                                <button
                                  onClick={() => {
                                    setBulkActionsOpen(false);
                                    if (selectedLeadIds.length === 0) {
                                      showToast('Selecione ao menos um lead para marcar oportunidade.');
                                      return;
                                    }
                                    setLeads(leads.map(l => selectedLeadIds.includes(l.id) ? { ...l, stage: 'Oportunidade' } : l));
                                    showToast(`${selectedLeadIds.length} lead(s) marcado(s) como Oportunidade!`);
                                    setSelectedLeadIds([]);
                                  }}
                                  className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center space-x-2 text-amber-600"
                                >
                                  <span>★</span>
                                  <span>Marcar como oportunidade</span>
                                </button>
                                <button
                                  onClick={() => {
                                    setBulkActionsOpen(false);
                                    handleExportCSV();
                                  }}
                                  className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center space-x-2 text-slate-700"
                                >
                                  <span>📥</span>
                                  <span>Exportar selecionados</span>
                                </button>
                                <button
                                  onClick={() => {
                                    setBulkActionsOpen(false);
                                    showToast('Tag "campanha_novembro_2026" adicionada aos leads!');
                                  }}
                                  className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center space-x-2 text-slate-700"
                                >
                                  <span>🏷</span>
                                  <span>Adicionar tag</span>
                                </button>
                                <div className="border-t border-slate-100 my-1"></div>
                                <button
                                  onClick={() => {
                                    setBulkActionsOpen(false);
                                    if (selectedLeadIds.length === 0) {
                                      showToast('Selecione leads para excluir.');
                                      return;
                                    }
                                    if (confirm(`Deseja excluir ${selectedLeadIds.length} lead(s) selecionado(s)?`)) {
                                      setLeads(leads.filter(l => !selectedLeadIds.includes(l.id)));
                                      showToast(`${selectedLeadIds.length} lead(s) excluído(s).`);
                                      setSelectedLeadIds([]);
                                    }
                                  }}
                                  className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600 flex items-center space-x-2"
                                >
                                  <span>🗑</span>
                                  <span>Excluir leads selecionados</span>
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Tabela Oficial de Leads (1:1 com RD Station) */}
                      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#FAFBFB] border-b border-slate-200 font-bold text-slate-500 uppercase text-[11px] tracking-wider">
                            <tr>
                              <th className="py-3.5 px-4 w-10 text-center">
                                <input
                                  type="checkbox"
                                  checked={selectedLeadIds.length === leads.length && leads.length > 0}
                                  onChange={(e) => {
                                    if (e.target.checked) setSelectedLeadIds(leads.map(l => l.id));
                                    else setSelectedLeadIds([]);
                                  }}
                                  className="rounded text-[#00A4B8] cursor-pointer"
                                />
                              </th>
                              <th className="py-3.5 px-4 w-10 text-center">Opt</th>
                              <th className="py-3.5 px-4">Nome do Lead</th>
                              <th className="py-3.5 px-4">Email</th>
                              <th className="py-3.5 px-4">Cargo / Empresa</th>
                              <th className="py-3.5 px-4 text-center">Lead Scoring</th>
                              <th className="py-3.5 px-4 text-right">Última Conversão</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {leads
                              .filter(l => {
                                const q = leadsSearch.toLowerCase();
                                return l.name.toLowerCase().includes(q) || l.email.toLowerCase().includes(q) || (l.company && l.company.toLowerCase().includes(q));
                              })
                              .filter(l => selectedLeadScoringFilter === 'todos' || l.profile === selectedLeadScoringFilter)
                              .map((lead) => (
                                <tr key={lead.id} className="hover:bg-slate-50/80 transition">
                                  {/* Checkbox de Seleção */}
                                  <td className="py-3.5 px-4 text-center">
                                    <input
                                      type="checkbox"
                                      checked={selectedLeadIds.includes(lead.id)}
                                      onChange={(e) => {
                                        if (e.target.checked) setSelectedLeadIds([...selectedLeadIds, lead.id]);
                                        else setSelectedLeadIds(selectedLeadIds.filter(id => id !== lead.id));
                                      }}
                                      className="rounded text-[#00A4B8] cursor-pointer"
                                    />
                                  </td>

                                  {/* Estrela de Oportunidade */}
                                  <td className="py-3.5 px-4 text-center">
                                    <button
                                      onClick={() => {
                                        const newStage = lead.stage === 'Oportunidade' ? 'Lead' : 'Oportunidade';
                                        setLeads(leads.map(l => l.id === lead.id ? { ...l, stage: newStage } : l));
                                        showToast(`Lead ${lead.name} ${newStage === 'Oportunidade' ? 'marcado como Oportunidade ★' : 'desmarcado como oportunidade'}.`);
                                      }}
                                      className={`text-lg leading-none cursor-pointer transition ${
                                        lead.stage === 'Oportunidade'
                                          ? 'text-amber-400 hover:scale-110'
                                          : 'text-slate-300 hover:text-amber-300'
                                      }`}
                                      title={lead.stage === 'Oportunidade' ? 'Oportunidade ativa (clique para desmarcar)' : 'Marcar como oportunidade'}
                                    >
                                      ★
                                    </button>
                                  </td>

                                  {/* Nome com link para ficha do lead */}
                                  <td className="py-3.5 px-4 font-bold text-[#0077b6]">
                                    <button
                                      onClick={() => {
                                        setSelectedLeadId(lead.id);
                                        navigateTo('lead-detail');
                                      }}
                                      className="hover:underline text-left cursor-pointer text-xs font-bold"
                                    >
                                      {lead.name}
                                    </button>
                                  </td>

                                  {/* Email */}
                                  <td className="py-3.5 px-4 text-slate-600 font-mono text-[11px]">
                                    {lead.email}
                                  </td>

                                  {/* Cargo e Empresa */}
                                  <td className="py-3.5 px-4 text-slate-700">
                                    <div className="font-semibold">{lead.company}</div>
                                    <div className="text-[10px] text-slate-400">{lead.jobTitle}</div>
                                  </td>

                                  {/* Lead Scoring (Perfil Letra + Estrelas de Interesse) */}
                                  <td className="py-3.5 px-4 text-center whitespace-nowrap">
                                    <div className="inline-flex items-center space-x-1.5 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded-full">
                                      <span className={`w-4 h-4 rounded-full text-white text-[9px] font-black flex items-center justify-center ${
                                        lead.profile === 'A' ? 'bg-emerald-600' :
                                        lead.profile === 'B' ? 'bg-sky-600' :
                                        lead.profile === 'C' ? 'bg-amber-500' : 'bg-slate-400'
                                      }`}>
                                        {lead.profile || 'B'}
                                      </span>
                                      <span className="text-amber-400 text-xs font-bold">
                                        {'★'.repeat(Math.min(5, Math.max(1, Math.round((lead.score || 50) / 20))))}
                                      </span>
                                      <span className="text-[10px] text-slate-500 font-bold">
                                        {lead.score || 0} pts
                                      </span>
                                    </div>
                                  </td>

                                  {/* Data da Última Conversão */}
                                  <td className="py-3.5 px-4 text-right text-slate-500 font-medium whitespace-nowrap">
                                    {lead.lastConversion || '16/11/2026 14:00'}
                                  </td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* ======================================================== */}
                  {/* ABA 2: EMPRESAS CADASTRADAS (/empresas 1:1) */}
                  {/* ======================================================== */}
                  {leadsTab === 'empresas' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="relative max-w-md w-full text-xs">
                          <input
                            type="text"
                            placeholder="Buscar por nome da empresa ou setor..."
                            value={empresaSearch}
                            onChange={(e) => setEmpresaSearch(e.target.value)}
                            className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg text-xs focus:outline-none focus:border-[#00A4B8]"
                          />
                          <span className="absolute left-2.5 top-2.5 text-slate-400">🔍</span>
                        </div>
                        <button
                          onClick={() => setModalOpen('new-empresa')}
                          className="bg-[#0080a7] hover:bg-[#006e8f] text-white font-bold px-4 py-2 rounded-lg text-xs transition flex items-center space-x-1.5 shadow-sm cursor-pointer"
                        >
                          <span>+</span>
                          <span>Nova Empresa</span>
                        </button>
                      </div>

                      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#FAFBFB] border-b border-slate-200 font-bold text-slate-500 uppercase text-[11px] tracking-wider">
                            <tr>
                              <th className="py-3.5 px-5">Nome da Empresa</th>
                              <th className="py-3.5 px-4">Setor</th>
                              <th className="py-3.5 px-4">Tamanho</th>
                              <th className="py-3.5 px-4">Telefone</th>
                              <th className="py-3.5 px-4 text-center">Leads Vinculados</th>
                              <th className="py-3.5 px-5 text-right">Ações</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {empresas
                              .filter(e => e.name.toLowerCase().includes(empresaSearch.toLowerCase()) || e.sector.toLowerCase().includes(empresaSearch.toLowerCase()))
                              .map((emp) => (
                                <tr key={emp.id} className="hover:bg-slate-50/80 transition">
                                  <td className="py-3.5 px-5 font-bold text-[#0077b6]">
                                    <div className="text-xs">{emp.name}</div>
                                    <div className="text-[10px] text-slate-400 font-mono">{emp.website}</div>
                                  </td>
                                  <td className="py-3.5 px-4">
                                    <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[11px] font-semibold">
                                      {emp.sector}
                                    </span>
                                  </td>
                                  <td className="py-3.5 px-4 text-slate-600 font-medium">
                                    {emp.size} colaboradores
                                  </td>
                                  <td className="py-3.5 px-4 text-slate-600 font-mono text-[11px]">
                                    {emp.phone}
                                  </td>
                                  <td className="py-3.5 px-4 text-center font-bold text-slate-800">
                                    {emp.leadsCount.toLocaleString('pt-BR')}
                                  </td>
                                  <td className="py-3.5 px-5 text-right">
                                    <button
                                      onClick={() => {
                                        setLeadsSearch(emp.name);
                                        setLeadsTab('leads');
                                        showToast(`Filtrando leads de ${emp.name}`);
                                      }}
                                      className="px-3 py-1 bg-white hover:bg-sky-50 border border-slate-200 text-[#0077b6] font-bold rounded text-xs transition cursor-pointer"
                                    >
                                      Ver Contatos
                                    </button>
                                  </td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* ======================================================== */}
                  {/* ABA 3: HISTÓRICO DE IMPORTAÇÕES (/contact_imports 1:1) */}
                  {/* ======================================================== */}
                  {leadsTab === 'importacoes' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-extrabold text-sm text-[#1F2D30]">Histórico de Importações de Contatos</h3>
                          <p className="text-[11px] text-slate-500">Planilhas processadas e contatos sincronizados com a base.</p>
                        </div>
                        <button
                          onClick={() => { setImportStep(1); setModalOpen('import-leads'); }}
                          className="bg-[#0080a7] hover:bg-[#006e8f] text-white font-bold px-4 py-2 rounded-lg text-xs transition flex items-center space-x-1.5 shadow-sm cursor-pointer"
                        >
                          <span>+</span>
                          <span>Importar Leads</span>
                        </button>
                      </div>

                      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#FAFBFB] border-b border-slate-200 font-bold text-slate-500 uppercase text-[11px] tracking-wider">
                            <tr>
                              <th className="py-3.5 px-5">Arquivo / Nome</th>
                              <th className="py-3.5 px-4">Enviado por</th>
                              <th className="py-3.5 px-4">Tag Atribuída</th>
                              <th className="py-3.5 px-4 text-center">Atualizados</th>
                              <th className="py-3.5 px-4 text-center">Novos Leads</th>
                              <th className="py-3.5 px-4 text-center">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {importHistory.map((imp) => (
                              <tr key={imp.id} className="hover:bg-slate-50/80 transition">
                                <td className="py-3.5 px-5 font-bold text-slate-800">
                                  <div className="flex items-center space-x-2">
                                    <span>📄</span>
                                    <span>{imp.name}</span>
                                  </div>
                                </td>
                                <td className="py-3.5 px-4 text-slate-600">
                                  <div>{imp.user}</div>
                                  <div className="text-[10px] text-slate-400">{imp.date}</div>
                                </td>
                                <td className="py-3.5 px-4">
                                  <span className="bg-sky-50 text-[#008299] border border-sky-200 px-2 py-0.5 rounded text-[11px] font-semibold">
                                    {imp.tag}
                                  </span>
                                </td>
                                <td className="py-3.5 px-4 text-center text-slate-700 font-semibold">
                                  {imp.updated}
                                </td>
                                <td className="py-3.5 px-4 text-center font-bold text-emerald-700">
                                  +{imp.added}
                                </td>
                                <td className="py-3.5 px-4 text-center">
                                  <span className="bg-[#E1F7EC] text-[#0E8A4C] border border-emerald-200 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase">
                                    {imp.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* ======================================================== */}
                  {/* ABA 4: HISTÓRICO DE EXPORTAÇÕES (/leads/exportacoes 1:1) */}
                  {/* ======================================================== */}
                  {leadsTab === 'exportacoes' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-extrabold text-sm text-[#1F2D30]">Histórico de Exportações de Leads</h3>
                          <p className="text-[11px] text-slate-500">Arquivos CSV solicitados e links gerados para download.</p>
                        </div>
                        <button
                          onClick={() => setModalOpen('export-leads')}
                          className="bg-[#0080a7] hover:bg-[#006e8f] text-white font-bold px-4 py-2 rounded-lg text-xs transition flex items-center space-x-1.5 shadow-sm cursor-pointer"
                        >
                          <span>+</span>
                          <span>Nova Exportação</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {exportHistory.map((exp) => (
                          <div key={exp.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-3">
                            <div className="flex items-start justify-between">
                              <span className="bg-sky-50 text-[#008299] font-bold text-[10px] px-2 py-0.5 rounded uppercase">
                                {exp.origin}
                              </span>
                              <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                                {exp.status}
                              </span>
                            </div>
                            <h4 className="font-bold text-xs text-[#1F2D30]">{exp.name}</h4>
                            <div className="text-[11px] text-slate-500 space-y-1">
                              <div>📅 {exp.date}</div>
                              <div>👤 {exp.user}</div>
                              <div>📊 {exp.count.toLocaleString('pt-BR')} leads exportados ({exp.fieldsCount} colunas)</div>
                            </div>
                            <button
                              onClick={() => {
                                handleExportCSV();
                                showToast(`Download da exportação "${exp.name}" iniciado!`);
                              }}
                              className="w-full mt-2 py-1.5 bg-slate-50 hover:bg-sky-50 border border-slate-200 text-[#008299] font-bold rounded-lg text-xs transition flex items-center justify-center space-x-1.5 cursor-pointer"
                            >
                              <span>📥</span>
                              <span>Baixar CSV</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              

              {/* ======================================================== */}
              {/* TELA: DETALHES DO LEAD */}
              {/* ======================================================== */}
              {currentRoute === 'lead-detail' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn">
                  <button onClick={() => navigateTo('leads')} className="text-xs font-bold text-sky-700 hover:underline flex items-center space-x-1">
                    <span>‹</span>
                    <span>Voltar para a Base de Leads</span>
                  </button>

                  <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-start justify-between">
                    <div className="flex items-start space-x-5">
                      <div className="w-20 h-20 rounded-xl bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-400 font-bold text-2xl">
                        👤
                      </div>
                      <div>
                        <div className="flex items-center space-x-3">
                          <h1 className="text-2xl font-extrabold text-rd-dark">{selectedLead.name}</h1>
                          <div className="flex items-center space-x-1 bg-slate-100 px-2.5 py-1 rounded-full text-xs font-bold text-slate-600">
                            <span>Perfil {selectedLead.profile}</span>
                            <span>•</span>
                            <span>{selectedLead.score} pts</span>
                          </div>
                        </div>
                        <div className="text-xs text-rd-grayText mt-2 space-y-1">
                          <div>💼 <strong>Cargo:</strong> {selectedLead.jobTitle}</div>
                          <div>🏢 <strong>Empresa:</strong> <span className="text-sky-700 font-bold">{selectedLead.company}</span></div>
                          <div>🌪 <strong>Estágio do funil:</strong> <span className="font-semibold text-slate-700">{selectedLead.stage}</span></div>
                          <div>👤 <strong>Dono do Lead:</strong> {selectedLead.owner}</div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col space-y-2 text-xs font-bold">
                      <button onClick={() => setModalOpen('mark-sale')} className="bg-emerald-50 text-emerald-700 border border-emerald-300 px-4 py-2 rounded-lg hover:bg-emerald-100 transition flex items-center space-x-1.5 shadow-sm">
                        <span>🛒</span>
                        <span>Marcar uma venda</span>
                      </button>
                      <button
                        onClick={() => {
                          const newStage = selectedLead.stage === 'Oportunidade' ? 'Lead' : 'Oportunidade';
                          setLeads(leads.map(l => l.id === selectedLead.id ? { ...l, stage: newStage } : l));
                          showToast(`Lead marcado como ${newStage}!`);
                        }}
                        className="bg-amber-50 text-amber-700 border border-amber-300 px-4 py-2 rounded-lg hover:bg-amber-100 transition flex items-center space-x-1.5 shadow-sm"
                      >
                        <span>★</span>
                        <span>{selectedLead.stage === 'Oportunidade' ? 'Desmarcar Oportunidade' : 'Marcar oportunidade'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="space-y-4">
                      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                        <h3 className="text-xs font-bold text-rd-dark uppercase tracking-wider mb-2">Dados de Identificação</h3>
                        <div className="text-xs space-y-2">
                          <div><span className="text-slate-400 block">Email</span><span className="font-bold text-sky-800">{selectedLead.email}</span></div>
                          <div><span className="text-slate-400 block">Celular</span><span className="font-bold text-slate-700">{selectedLead.phone}</span></div>
                        </div>
                      </div>
                      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-xs font-bold text-rd-dark uppercase tracking-wider">Tags</h3>
                          <button onClick={() => setModalOpen('add-tag')} className="text-xs text-rd-cyan font-bold hover:underline">+ Adicionar</button>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedLead.tags.map((t, idx) => (
                            <span key={idx} className="bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-full font-medium">🏷 {t}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-2 space-y-4">
                      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                        <h3 className="text-base font-bold text-rd-dark mb-4">Atividades do Lead</h3>
                        <div className="space-y-4 border-l-2 border-slate-200 pl-4 ml-2">
                          {selectedLead.timeline.map((item) => (
                            <div key={item.id} className="relative">
                              <div className="absolute -left-[23px] top-1 w-3.5 h-3.5 rounded-full bg-rd-cyan border-2 border-white"></div>
                              <div className="text-xs font-bold text-rd-dark">{item.title}</div>
                              <div className="text-[11px] text-slate-400 mt-0.5">{item.date}</div>
                              <div className="text-xs text-slate-600 mt-1 bg-slate-50 p-2 rounded-lg">{item.desc}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA: CAMPOS PERSONALIZADOS (OFICIAL RD STATION) */}
              {/* ======================================================== */}
              {currentRoute === 'campos' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <h1 className="text-2xl font-extrabold text-rd-dark">Campos Personalizados</h1>
                        <span className="text-sky-600 text-sm cursor-pointer font-bold" title="Informações sobre campos">ℹ</span>
                      </div>
                      <p className="text-xs text-rd-grayText mt-0.5">
                        Crie e gerencie propriedades personalizadas dos seus Leads para formulários, segmentações e fluxos de automação
                      </p>
                    </div>
                    <button
                      onClick={() => navigateTo('new-custom-field-page')}
                      className="bg-[#1976D2] hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-lg text-sm transition flex items-center space-x-1.5 shadow"
                    >
                      <span>+ Criar Campo</span>
                    </button>
                  </div>

                  {/* Barra de Busca e Métricas */}
                  <div className="flex items-center justify-between">
                    <div className="relative max-w-md w-full">
                      <input
                        type="text"
                        placeholder="Buscar por nome ou identificador..."
                        value={customFieldsSearch}
                        onChange={(e) => setCustomFieldsSearch(e.target.value)}
                        className="w-full border border-slate-300 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-rd-cyan shadow-sm"
                      />
                      <span className="absolute left-3 top-2.5 text-slate-400 text-sm">🔍</span>
                    </div>
                    <div className="text-xs text-slate-500 font-semibold">
                      Total: <strong className="text-slate-800">{customFields.length} campos</strong> disponíveis na conta
                    </div>
                  </div>

                  {/* Tabela Oficial de Campos */}
                  <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-rd-grayText uppercase">
                        <tr>
                          <th className="py-3 px-4">Nome do Campo</th>
                          <th className="py-3 px-4">Identificador na API</th>
                          <th className="py-3 px-4">Tipo do Dado</th>
                          <th className="py-3 px-4">Obrigatório</th>
                          <th className="py-3 px-4">Origem</th>
                          <th className="py-3 px-4 text-right">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {customFields
                          .filter(f => f.label.toLowerCase().includes(customFieldsSearch.toLowerCase()) || f.identifier.toLowerCase().includes(customFieldsSearch.toLowerCase()))
                          .map((field) => (
                            <tr key={field.id} className="hover:bg-slate-50/80 transition">
                              <td className="py-3.5 px-4 font-bold text-sky-800">{field.label}</td>
                              <td className="py-3.5 px-4 text-xs font-mono text-slate-600 bg-slate-50/80 rounded px-2 py-0.5 w-fit border border-slate-100">{field.identifier}</td>
                              <td className="py-3.5 px-4 text-xs font-semibold">
                                <span className="bg-sky-50 text-sky-800 border border-sky-200 px-2.5 py-0.5 rounded-full">
                                  {field.type}
                                </span>
                              </td>
                              <td className="py-3.5 px-4 text-xs font-bold">
                                {field.isRequired ? (
                                  <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">Sim</span>
                                ) : (
                                  <span className="text-slate-400">Não</span>
                                )}
                              </td>
                              <td className="py-3.5 px-4 text-xs font-semibold">
                                <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${field.origin === 'Padrão RD' ? 'bg-slate-100 text-slate-600' : 'bg-purple-50 text-purple-700 border border-purple-200'}`}>
                                  {field.origin}
                                </span>
                              </td>
                              <td className="py-3.5 px-4 text-right space-x-2">
                                <button onClick={() => showToast(`Editando configurações de "${field.label}"`)} className="px-2.5 py-1 text-xs font-bold text-[#1976D2] hover:bg-sky-50 rounded">
                                  Editar
                                </button>
                                {field.origin !== 'Padrão RD' && (
                                  <button
                                    onClick={() => {
                                      setCustomFields(customFields.filter(f => f.id !== field.id));
                                      showToast(`Campo "${field.label}" excluído.`);
                                    }}
                                    className="px-2 py-1 text-xs font-bold text-red-600 hover:bg-red-50 rounded"
                                  >
                                    Excluir
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA: AUTOMAÇÃO (LISTAGEM & EDITOR) */}
              {/* ======================================================== */}
              {currentRoute === 'workflows' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-rd-grayText uppercase font-semibold">Automação</div>
                      <h1 className="text-2xl font-extrabold text-rd-dark">Fluxos de Automação</h1>
                    </div>
                    <button
                      onClick={() => setModalOpen('new-workflow')}
                      className="bg-rd-tealDark text-white font-bold px-5 py-2 rounded-lg text-sm hover:bg-slate-900 transition flex items-center space-x-2"
                    >
                      <span>+ Criar fluxo</span>
                    </button>
                  </div>

                  <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-rd-grayText uppercase">
                        <tr>
                          <th className="py-3 px-4">Nome do Fluxo</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4">Entrada de Leads</th>
                          <th className="py-3 px-4">Criação</th>
                          <th className="py-3 px-4 text-right">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {workflows.map((wf) => (
                          <tr key={wf.id} className="hover:bg-slate-50/80 transition">
                            <td className="py-3.5 px-4 font-bold">
                              <button onClick={() => { setActiveWorkflow({ ...activeWorkflow, id: wf.id, name: wf.name }); navigateTo('workflow-editor'); }} className="text-sky-700 hover:underline">
                                {wf.name}
                              </button>
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="bg-rd-green text-white text-[11px] font-extrabold px-2.5 py-0.5 rounded-full uppercase">{wf.status}</span>
                            </td>
                            <td className="py-3.5 px-4 font-semibold text-slate-700">{wf.leadsCount}</td>
                            <td className="py-3.5 px-4 text-xs text-slate-500">{wf.createdDate}</td>
                            <td className="py-3.5 px-4 text-right">
                              <button onClick={() => { setActiveWorkflow({ ...activeWorkflow, id: wf.id, name: wf.name }); navigateTo('workflow-editor'); }} className="px-3 py-1 bg-sky-50 text-sky-800 rounded text-xs font-bold hover:bg-sky-100">
                                Abrir Editor
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA: EDITOR VISUAL DE AUTOMAÇÃO */}
              {/* ======================================================== */}
              {currentRoute === 'workflow-editor' && (
                <div className="flex-1 flex flex-col h-full bg-rd-bg overflow-hidden relative">
                  <div className="h-12 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0">
                    <div className="flex items-center space-x-6 text-sm font-bold">
                      <button className="pb-3 pt-3 border-b-2 border-rd-cyan text-sky-800">Editor Visual</button>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <button onClick={() => showToast('Simulação: 1 Lead percorreu o fluxo com sucesso!')} className="border border-slate-300 text-slate-700 px-3 py-1.5 rounded-lg font-bold hover:bg-slate-50">
                        ▶ Testar Fluxo
                      </button>
                      <button
                        onClick={() => {
                          const newStatus = activeWorkflow.status === 'ATIVO' ? 'RASCUNHO' : 'ATIVO';
                          setActiveWorkflow({ ...activeWorkflow, status: newStatus });
                          showToast(`Fluxo salvo e marcado como ${newStatus}!`);
                        }}
                        className="bg-rd-tealDark text-white font-bold px-4 py-1.5 rounded-lg hover:bg-slate-900 transition shadow"
                      >
                        ✓ {activeWorkflow.status === 'ATIVO' ? 'Salvo e Ativo' : 'Salvar e Ativar'}
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 overflow-auto p-12 flex items-center justify-start min-w-[1200px] relative">
                    {!drawerOpen && (
                      <button onClick={() => { setInsertIndex(activeWorkflow.nodes.length - 1); setDrawerOpen('actions'); }} className="absolute top-6 right-6 bg-white border border-slate-300 shadow-md hover:shadow-lg px-4 py-2 rounded-full font-bold text-sm text-rd-dark flex items-center space-x-2 transition z-10">
                        <span>Ações</span><span className="text-rd-cyan">›</span>
                      </button>
                    )}

                    <div className="flex items-center space-x-2">
                      {activeWorkflow.nodes.map((node, idx) => (
                        <React.Fragment key={node.id}>
                          <div
                            onClick={() => {
                              setSelectedNodeId(node.id);
                              if (node.type === 'WTDEL') setDrawerOpen('node-config');
                              else if (node.type !== 'TRIGGER') setDrawerOpen('node-generic-config');
                            }}
                            className={`rounded-2xl p-5 shadow-sm cursor-pointer transition relative ${node.type === 'TRIGGER' ? 'w-72 bg-white border border-slate-300' : 'w-64'} ${selectedNodeId === node.id ? 'bg-rd-cyanSelected border-2 border-rd-cyan text-rd-dark font-bold ring-2 ring-rd-cyan/30' : 'bg-white border border-slate-300 hover:shadow-md'}`}
                          >
                            {selectedNodeId === node.id && node.type !== 'TRIGGER' && (
                              <button onClick={(e) => { e.stopPropagation(); handleDeleteNode(node.id); }} className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-slate-800 text-white text-xs font-extrabold flex items-center justify-center hover:bg-red-600 transition shadow">
                                ✕
                              </button>
                            )}

                            {node.type === 'TRIGGER' ? (
                              <div>
                                <div className="text-xs font-bold text-rd-dark mb-2">Devem percorrer o fluxo</div>
                                <div className="bg-rd-navy text-white text-[11px] font-bold px-2 py-0.5 rounded mb-2 inline-block">Leads que vão atender aos critérios</div>
                                <div className="text-[11px] text-rd-grayText">converteram no evento</div>
                                <div className="text-xs font-extrabold text-rd-dark mt-1 break-words">{node.criteriaValue}</div>
                              </div>
                            ) : (
                              <div className="flex items-center space-x-3">
                                <div className={`w-8 h-8 rounded-full ${node.iconColor || 'bg-slate-700'} text-white flex items-center justify-center font-bold text-sm shrink-0`}>
                                  {node.icon}
                                </div>
                                <div className="overflow-hidden">
                                  <div className="text-xs font-bold text-slate-700">{node.title}</div>
                                  <div className="text-xs font-extrabold text-rd-dark mt-0.5 truncate">{node.display || node.title}</div>
                                </div>
                              </div>
                            )}
                          </div>

                          <div className="flex items-center">
                            <div className="w-5 h-0.5 bg-slate-300"></div>
                            <button
                              onClick={() => { setInsertIndex(idx); setDrawerOpen('actions'); }}
                              className="w-6 h-6 rounded-full bg-white border border-slate-300 text-slate-500 hover:text-rd-cyan hover:border-rd-cyan flex items-center justify-center font-bold text-sm shadow-sm transition hover:scale-110"
                              title="Inserir ação neste ponto"
                            >
                              +
                            </button>
                            <div className="w-5 h-0.5 bg-slate-300"></div>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Gaveta de Ações do Fluxo */}
                  {drawerOpen === 'actions' && (
                    <div className="absolute top-12 right-0 bottom-0 w-96 bg-white border-l border-slate-300 shadow-2xl flex flex-col z-20 animate-slideLeft">
                      <div className="p-4 border-b border-slate-200 flex items-center justify-between">
                        <div><h3 className="text-lg font-extrabold text-rd-dark">Ações</h3><span className="text-xs text-rd-grayText">Clique para inserir no fluxo</span></div>
                        <button onClick={() => setDrawerOpen(null)} className="text-slate-400 font-bold text-lg p-1">✕</button>
                      </div>
                      <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        <div onClick={() => handleAddNode('SDEMA', 'Enviar E-mail', '✉', 'bg-purple-600', 'Campanha de Boas-Vindas 2026')} className="p-2.5 bg-white border border-slate-200 rounded-lg hover:border-rd-cyan cursor-pointer transition flex items-center justify-between">
                          <div className="flex items-center space-x-2.5"><span className="w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center text-xs">✉</span><span className="text-xs font-bold text-rd-dark">Enviar e-mail</span></div>
                          <span className="text-xs font-bold text-rd-cyan">+ Adicionar</span>
                        </div>
                        <div onClick={() => handleAddNode('SDWPP', 'Enviar WhatsApp', '💬', 'bg-emerald-500', 'Mensagem WhatsApp de Boas-Vindas')} className="p-2.5 bg-white border border-slate-200 rounded-lg hover:border-rd-cyan cursor-pointer transition flex items-center justify-between">
                          <div className="flex items-center space-x-2.5"><span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs">💬</span><span className="text-xs font-bold text-rd-dark">Enviar WhatsApp</span></div>
                          <span className="text-xs font-bold text-rd-cyan">+ Adicionar</span>
                        </div>
                        <div onClick={() => handleAddNode('WTDEL', 'Espera', '⏱', 'bg-amber-500', '2 dia(s), 0 hora(s) e 0 minuto(s)', { days: 2, hours: 0, minutes: 0 })} className="p-2.5 bg-white border border-slate-200 rounded-lg hover:border-rd-cyan cursor-pointer transition flex items-center justify-between">
                          <div className="flex items-center space-x-2.5"><span className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs">⏱</span><span className="text-xs font-bold text-rd-dark">Espera</span></div>
                          <span className="text-xs font-bold text-rd-cyan">+ Adicionar</span>
                        </div>
                        <div onClick={() => handleAddNode('ADTAG', 'Adicionar Tags', '🏷', 'bg-pink-500', 'Adicionar tag: lead-qualificado')} className="p-2.5 bg-white border border-slate-200 rounded-lg hover:border-rd-cyan cursor-pointer transition flex items-center justify-between">
                          <div className="flex items-center space-x-2.5"><span className="w-6 h-6 rounded-full bg-pink-500 text-white flex items-center justify-center text-xs">🏷</span><span className="text-xs font-bold text-rd-dark">Adicionar Tags</span></div>
                          <span className="text-xs font-bold text-rd-cyan">+ Adicionar</span>
                        </div>
                        <div onClick={() => handleAddNode('MKSAL', 'Marcar Venda', '🛒', 'bg-emerald-600', 'Marcar Venda de R$ 2.500,00')} className="p-2.5 bg-white border border-slate-200 rounded-lg hover:border-rd-cyan cursor-pointer transition flex items-center justify-between">
                          <div className="flex items-center space-x-2.5"><span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">🛒</span><span className="text-xs font-bold text-rd-dark">Marcar Venda</span></div>
                          <span className="text-xs font-bold text-rd-cyan">+ Adicionar</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Gaveta de Espera */}
                  {drawerOpen === 'node-config' && (
                    <div className="absolute top-12 right-0 bottom-0 w-96 bg-white border-l border-slate-300 shadow-2xl flex flex-col z-20 animate-slideLeft p-6">
                      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                        <h3 className="text-lg font-extrabold text-rd-dark">Configurar Espera</h3>
                        <button onClick={() => setDrawerOpen(null)} className="text-slate-400 font-bold text-lg">✕</button>
                      </div>
                      <div className="py-6 space-y-6">
                        <div className="flex items-center space-x-2">
                          <div className="flex-1 border border-slate-300 rounded-lg px-3 py-2 flex items-center justify-between">
                            <input id="in-days" type="number" defaultValue={0} className="w-12 text-sm font-bold focus:outline-none" />
                            <span className="text-xs text-slate-500">dia</span>
                          </div>
                          <div className="flex-1 border border-slate-300 rounded-lg px-3 py-2 flex items-center justify-between">
                            <input id="in-hours" type="number" defaultValue={0} className="w-12 text-sm font-bold focus:outline-none" />
                            <span className="text-xs text-slate-500">hora</span>
                          </div>
                          <div className="flex-1 border border-slate-300 rounded-lg px-3 py-2 flex items-center justify-between">
                            <input id="in-mins" type="number" defaultValue={5} className="w-12 text-sm font-bold focus:outline-none" />
                            <span className="text-xs text-slate-500">min</span>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            const d = document.getElementById('in-days')?.value || 0;
                            const h = document.getElementById('in-hours')?.value || 0;
                            const m = document.getElementById('in-mins')?.value || 1;
                            const newDisp = `${d} dia(s), ${h} hora(s) e ${m} minuto(s)`;
                            setActiveWorkflow({
                              ...activeWorkflow,
                              nodes: activeWorkflow.nodes.map(n => n.id === selectedNodeId ? { ...n, display: newDisp } : n)
                            });
                            setDrawerOpen(null);
                            showToast(`Tempo de espera atualizado para ${newDisp}!`);
                          }}
                          className="w-full bg-rd-tealDark text-white font-bold py-2.5 rounded-lg text-sm hover:bg-slate-900 transition"
                        >
                          Salvar Configuração
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Gaveta Genérica */}
                  {drawerOpen === 'node-generic-config' && (
                    <div className="absolute top-12 right-0 bottom-0 w-96 bg-white border-l border-slate-300 shadow-2xl flex flex-col z-20 animate-slideLeft p-6">
                      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                        <h3 className="text-lg font-extrabold text-rd-dark">Editar Ação</h3>
                        <button onClick={() => setDrawerOpen(null)} className="text-slate-400 font-bold text-lg">✕</button>
                      </div>
                      <div className="py-6 space-y-4">
                        <input
                          id="in-generic-title"
                          type="text"
                          defaultValue={activeWorkflow.nodes.find(n => n.id === selectedNodeId)?.display || ''}
                          className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan"
                        />
                        <button
                          onClick={() => {
                            const val = document.getElementById('in-generic-title')?.value;
                            if (val) {
                              setActiveWorkflow({
                                ...activeWorkflow,
                                nodes: activeWorkflow.nodes.map(n => n.id === selectedNodeId ? { ...n, display: val } : n)
                              });
                              setDrawerOpen(null);
                              showToast('Ação atualizada no canvas!');
                            }
                          }}
                          className="w-full bg-rd-tealDark text-white font-bold py-2.5 rounded-lg text-sm hover:bg-slate-900 transition"
                        >
                          Salvar Alteração
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA OFICIAL 1: CAMPANHAS DE E-MAIL / ENVIADOS (/emails/sent 1:1) */}
              {/* ======================================================== */}
              {(currentRoute === 'emails-sent' || currentRoute === 'emails') && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  {/* Cabeçalho Oficial: Título, Ícone de Configurações, Comparar Canais e Criar E-mail */}
                  <div className="flex items-center justify-between pb-1">
                    <div className="flex items-center space-x-3">
                      <h1 className="text-3xl font-extrabold text-[#1F2D30] tracking-tight">E-mail</h1>
                      <button
                        onClick={() => navigateTo('settings')}
                        className="text-slate-400 hover:text-[#008299] p-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
                        title="Configurações de Envio e Domínios"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                      </button>
                    </div>

                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => {
                          navigateTo('analytics');
                          showToast('Relatório de Comparação de Canais carregado!');
                        }}
                        className="bg-[#D7F4FA] hover:bg-[#c3eef7] text-[#008299] font-bold px-4 py-2.5 rounded-lg text-xs transition flex items-center space-x-2 shadow-2xs cursor-pointer"
                      >
                        <span className="text-sm font-bold">📊</span>
                        <span>Comparar canais</span>
                      </button>

                      <button
                        onClick={() => navigateTo('bee-templates')}
                        className="bg-[#0C3243] hover:bg-slate-900 text-white font-bold px-5 py-2.5 rounded-lg text-xs transition flex items-center space-x-2 shadow-sm cursor-pointer"
                        title="Criar novo e-mail a partir de modelos"
                      >
                        <span className="text-sm font-bold">✉</span>
                        <span>Criar E-mail</span>
                      </button>
                    </div>
                  </div>

                  {/* Barra de Filtros, Período, Busca e Ordenação */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex items-center space-x-3 flex-1 max-w-2xl">
                      {/* Campo de Busca */}
                      <div className="relative w-72">
                        <input
                          type="text"
                          placeholder="Buscar e-mail"
                          value={emailSearchQuery}
                          onChange={(e) => setEmailSearchQuery(e.target.value)}
                          className="w-full bg-white border border-slate-300 rounded-lg pl-3 pr-8 py-2 text-xs font-medium focus:outline-none focus:border-[#00A4B8] shadow-2xs"
                        />
                        <span className="absolute right-2.5 top-2.5 text-slate-400 text-xs pointer-events-none">🔍</span>
                      </div>

                      {/* Dropdown de Período */}
                      <select
                        value={emailPeriodFilter}
                        onChange={(e) => setEmailPeriodFilter(e.target.value)}
                        className="bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#00A4B8] shadow-2xs cursor-pointer"
                      >
                        <option value="all">📅 Todo o período</option>
                        <option value="30days">📅 Últimos 30 dias</option>
                        <option value="60days">📅 Últimos 60 dias</option>
                        <option value="year">📅 Este ano (2026)</option>
                      </select>

                      {/* Dropdown de Filtros Avançados */}
                      <button
                        onClick={() => showToast('Filtros avançados: Tipo de Envio, Remetente e Segmentações')}
                        className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold px-3 py-2 rounded-lg text-xs flex items-center space-x-1.5 shadow-2xs cursor-pointer"
                      >
                        <span>▼</span>
                        <span>Filtros</span>
                        <span className="text-[10px] text-slate-400">▾</span>
                      </button>

                      {/* Dropdown de Ordenação */}
                      <select
                        value={emailSortOrder}
                        onChange={(e) => setEmailSortOrder(e.target.value)}
                        className="bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#00A4B8] shadow-2xs cursor-pointer"
                      >
                        <option value="desc">⇅ Data de envio (Mais recentes)</option>
                        <option value="asc">⇅ Data de envio (Mais antigos)</option>
                        <option value="open">⇅ Maior taxa de abertura</option>
                        <option value="click">⇅ Maior taxa de clique</option>
                      </select>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          showToast('Exportando relatório consolidado de campanhas em CSV...');
                          window.location.href = '/api/leads/export/csv';
                        }}
                        className="p-2 border border-slate-300 hover:bg-slate-50 text-slate-600 rounded-lg transition shadow-2xs cursor-pointer"
                        title="Exportar dados da tabela"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                      </button>
                    </div>
                  </div>

                  {/* 4 Abas Oficiais do RD Station 1:1 */}
                  <div className="border-b border-slate-200 flex items-center space-x-8 text-xs font-bold text-slate-500">
                    <button
                      onClick={() => setEmailTab('enviados')}
                      className={`pb-3 transition flex items-center space-x-1.5 cursor-pointer ${
                        emailTab === 'enviados'
                          ? 'border-b-2 border-[#00A4B8] text-[#008299] font-black'
                          : 'hover:text-slate-900'
                      }`}
                    >
                      <span>Enviados ({emailCampaigns.length})</span>
                    </button>

                    <button
                      onClick={() => setEmailTab('rascunhos')}
                      className={`pb-3 transition flex items-center space-x-1.5 cursor-pointer ${
                        emailTab === 'rascunhos'
                          ? 'border-b-2 border-[#00A4B8] text-[#008299] font-black'
                          : 'hover:text-slate-900'
                      }`}
                    >
                      <span>Rascunhos ({draftEmails.length})</span>
                    </button>

                    <button
                      onClick={() => setEmailTab('agendados')}
                      className={`pb-3 transition flex items-center space-x-1.5 cursor-pointer ${
                        emailTab === 'agendados'
                          ? 'border-b-2 border-[#00A4B8] text-[#008299] font-black'
                          : 'hover:text-slate-900'
                      }`}
                    >
                      <span>Agendados ({scheduledEmails.length})</span>
                    </button>

                    <button
                      onClick={() => setEmailTab('modelos')}
                      className={`pb-3 transition flex items-center space-x-1.5 cursor-pointer ${
                        emailTab === 'modelos'
                          ? 'border-b-2 border-[#00A4B8] text-[#008299] font-black'
                          : 'hover:text-slate-900'
                      }`}
                    >
                      <span>Modelos/Fluxos ({beeTemplates.length})</span>
                    </button>
                  </div>

                  {/* ======================================================== */}
                  {/* CONTEÚDO DA ABA 1: ENVIADOS (TABELA COMPLETA COM 9 COLUNAS) */}
                  {/* ======================================================== */}
                  {emailTab === 'enviados' && (
                    <div className="space-y-4">
                      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#FAFBFB] border-b border-slate-200 font-bold text-slate-500 uppercase text-[11px] tracking-wider">
                            <tr>
                              <th className="py-4 px-6">NOME DO E-MAIL</th>
                              <th className="py-4 px-4 whitespace-nowrap">
                                <div className="flex items-center space-x-1">
                                  <span>DATA DE ENVIO</span>
                                  <span>▾</span>
                                </div>
                              </th>
                              <th className="py-4 px-4 text-center">SELECIONADOS</th>
                              <th className="py-4 px-4 text-center">ABERTURA</th>
                              <th className="py-4 px-4 text-center">CLIQUES</th>
                              <th className="py-4 px-4 text-center">BOUNCES</th>
                              <th className="py-4 px-4 text-center">SPAM</th>
                              <th className="py-4 px-4 text-center">DESCADASTROS</th>
                              <th className="py-4 px-6 text-right">AÇÕES</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {emailCampaigns
                              .filter(em => !emailSearchQuery || em.name.toLowerCase().includes(emailSearchQuery.toLowerCase()))
                              .map((em) => (
                                <tr key={em.id} className="hover:bg-slate-50/80 transition group">
                                  {/* Nome do E-mail e Badge de Envio Inteligente */}
                                  <td className="py-4 px-6 max-w-xs">
                                    <div className="space-y-1.5">
                                      <button
                                        onClick={() => setPreviewEmailItem(em)}
                                        className="font-bold text-[13px] text-[#0077b6] hover:underline text-left cursor-pointer leading-snug"
                                        title="Clique para visualizar o e-mail e métricas"
                                      >
                                        {em.name}
                                      </button>
                                      {em.isSmart && (
                                        <div>
                                          <span className="inline-block bg-[#6938EF] text-white font-extrabold text-[9px] px-2 py-0.5 rounded uppercase tracking-wider shadow-2xs">
                                            ENVIO INTELIGENTE
                                          </span>
                                        </div>
                                      )}
                                    </div>
                                  </td>

                                  {/* Data de Envio */}
                                  <td className="py-4 px-4 whitespace-nowrap font-medium text-slate-600 text-xs">
                                    {em.date}
                                  </td>

                                  {/* Selecionados */}
                                  <td className="py-4 px-4 text-center">
                                    <div className="inline-flex items-center space-x-1.5 font-bold text-slate-800 text-xs">
                                      <span>{typeof em.selected === 'number' ? em.selected.toLocaleString('pt-BR') : em.selected}</span>
                                      {em.statusIcon === 'red_alert' && (
                                        <span className="w-4 h-4 rounded-full bg-rose-100 text-rose-600 font-black text-[10px] flex items-center justify-center" title="Base volumosa auditada">
                                          !
                                        </span>
                                      )}
                                      {em.statusIcon === 'orange_minus' && (
                                        <span className="w-4 h-4 rounded-full bg-amber-100 text-amber-600 font-black text-[10px] flex items-center justify-center" title="Segmentação otimizada">
                                          -
                                        </span>
                                      )}
                                    </div>
                                  </td>

                                  {/* Abertura */}
                                  <td className="py-4 px-4 text-center font-bold text-slate-800 text-xs">
                                    {em.openRate}
                                  </td>

                                  {/* Cliques */}
                                  <td className="py-4 px-4 text-center font-bold text-slate-800 text-xs">
                                    {em.clickRate}
                                  </td>

                                  {/* Bounces */}
                                  <td className="py-4 px-4 text-center font-semibold text-slate-600 text-xs">
                                    {em.bounceRate}
                                  </td>

                                  {/* Spam */}
                                  <td className="py-4 px-4 text-center font-semibold text-slate-600 text-xs">
                                    {em.spamRate || '0,00%'}
                                  </td>

                                  {/* Descadastros */}
                                  <td className="py-4 px-4 text-center font-semibold text-slate-600 text-xs">
                                    {em.unsubRate || '0,01%'}
                                  </td>

                                  {/* Ações (Dropdown de 3 pontinhos) */}
                                  <td className="py-4 px-6 text-right relative">
                                    <button
                                      onClick={() => setActiveEmailMenuId(activeEmailMenuId === em.id ? null : em.id)}
                                      className="w-7 h-7 rounded-full hover:bg-slate-200 text-slate-500 hover:text-slate-800 font-bold transition flex items-center justify-center cursor-pointer ml-auto"
                                      title="Mais opções"
                                    >
                                      ⋮
                                    </button>

                                    {activeEmailMenuId === em.id && (
                                      <div className="absolute right-6 top-11 w-44 bg-white border border-slate-200 rounded-xl shadow-xl z-30 py-1 font-semibold text-left text-xs animate-fadeIn">
                                        <button
                                          onClick={() => {
                                            setActiveEmailMenuId(null);
                                            setPreviewEmailItem(em);
                                          }}
                                          className="w-full px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center space-x-2"
                                        >
                                          <span>👁 Visualizar e-mail</span>
                                        </button>
                                        <button
                                          onClick={() => {
                                            setActiveEmailMenuId(null);
                                            setPreviewEmailItem(em);
                                          }}
                                          className="w-full px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center space-x-2"
                                        >
                                          <span>📊 Estatísticas</span>
                                        </button>
                                        <button
                                          onClick={() => {
                                            setActiveEmailMenuId(null);
                                            const duplicated = {
                                              ...em,
                                              id: `em-copy-${Date.now()}`,
                                              name: `Duplicado de ${em.name}`,
                                              date: 'Hoje às 14:00',
                                              selected: 0,
                                              openRate: '0,00%',
                                              clickRate: '0,00%',
                                              bounceRate: '0,00%'
                                            };
                                            setEmailCampaigns([duplicated, ...emailCampaigns]);
                                            showToast(`Campanha "${em.name}" duplicada com sucesso!`);
                                          }}
                                          className="w-full px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center space-x-2"
                                        >
                                          <span>📋 Duplicar</span>
                                        </button>
                                        <button
                                          onClick={() => {
                                            setActiveEmailMenuId(null);
                                            const newTpl = {
                                              id: `tpl-${Date.now()}`,
                                              title: `Modelo: ${em.name}`,
                                              category: 'Modelos Exportados',
                                              color: '#008299',
                                              badge: 'PERSONALIZADO',
                                              desc: `Modelo criado a partir da campanha "${em.name}".`
                                            };
                                            setBeeTemplates([newTpl, ...beeTemplates]);
                                            showToast('Modelo exportado para a biblioteca BEE com sucesso!');
                                          }}
                                          className="w-full px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center space-x-2 border-t border-slate-100"
                                        >
                                          <span>💾 Exportar modelo</span>
                                        </button>
                                      </div>
                                    )}
                                  </td>
                                </tr>
                              ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Paginação Oficial do RD Station 1:1 */}
                      <div className="flex items-center justify-between text-xs text-slate-500 pt-2 px-1">
                        <div>
                          Mostrando <strong>1 a {emailCampaigns.length}</strong> de <strong>698 e-mails</strong>
                        </div>
                        <div className="flex items-center space-x-1">
                          <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-slate-400 font-semibold cursor-not-allowed" disabled>
                            Anterior
                          </button>
                          <button className="px-3 py-1.5 bg-[#00A4B8] text-white font-bold rounded-lg shadow-2xs">
                            1
                          </button>
                          <button className="px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-700 font-semibold">
                            2
                          </button>
                          <button className="px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-700 font-semibold">
                            3
                          </button>
                          <span className="px-2 text-slate-400">...</span>
                          <button className="px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-700 font-semibold">
                            70
                          </button>
                          <button className="px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-700 font-semibold">
                            Próxima
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ======================================================== */}
                  {/* CONTEÚDO DA ABA 2: RASCUNHOS (1:1 COM IMAGEM 4) */}
                  {/* ======================================================== */}
                  {emailTab === 'rascunhos' && (
                    <div className="space-y-4">
                      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#FAFBFB] border-b border-slate-200 font-bold text-slate-500 uppercase text-[11px] tracking-wider">
                            <tr>
                              <th className="py-4 px-6">NOME DO E-MAIL</th>
                              <th className="py-4 px-6 whitespace-nowrap">
                                <div className="flex items-center space-x-1">
                                  <span>ÚLTIMA EDIÇÃO</span>
                                  <span>▾</span>
                                </div>
                              </th>
                              <th className="py-4 px-6 text-right">AÇÕES</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {draftEmails.map((dr) => (
                              <tr key={dr.id} className="hover:bg-slate-50/80 transition">
                                <td className="py-4 px-6">
                                  <button
                                    onClick={() => navigateTo('bee-templates')}
                                    className="font-bold text-[13px] text-[#0077b6] hover:underline text-left cursor-pointer"
                                  >
                                    {dr.name}
                                  </button>
                                </td>
                                <td className="py-4 px-6 font-medium text-slate-600">
                                  {dr.lastEdited}
                                </td>
                                <td className="py-4 px-6 text-right">
                                  <div className="flex items-center justify-end space-x-2">
                                    <button
                                      onClick={() => navigateTo('bee-templates')}
                                      className="px-3 py-1 bg-white hover:bg-sky-50 border border-slate-200 text-[#008299] font-bold rounded-md text-xs shadow-2xs"
                                    >
                                      Editar
                                    </button>
                                    <button
                                      onClick={() => {
                                        if (confirm(`Deseja excluir o rascunho "${dr.name}"?`)) {
                                          setDraftEmails(draftEmails.filter(d => d.id !== dr.id));
                                          showToast(`Rascunho "${dr.name}" excluído.`);
                                        }
                                      }}
                                      className="p-1 hover:bg-rose-50 text-rose-500 rounded font-bold text-sm"
                                      title="Excluir rascunho"
                                    >
                                      🗑
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* ======================================================== */}
                  {/* CONTEÚDO DA ABA 3: AGENDADOS */}
                  {/* ======================================================== */}
                  {emailTab === 'agendados' && (
                    <div className="space-y-4">
                      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#FAFBFB] border-b border-slate-200 font-bold text-slate-500 uppercase text-[11px] tracking-wider">
                            <tr>
                              <th className="py-4 px-6">NOME DO E-MAIL</th>
                              <th className="py-4 px-6">DATA PREVISTA DE ENVIO</th>
                              <th className="py-4 px-6 text-center">DESTINATÁRIOS ESTIMADOS</th>
                              <th className="py-4 px-6 text-right">AÇÕES</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {scheduledEmails.map((sc) => (
                              <tr key={sc.id} className="hover:bg-slate-50/80 transition">
                                <td className="py-4 px-6 font-bold text-slate-800 text-[13px]">
                                  {sc.name}
                                </td>
                                <td className="py-4 px-6 font-semibold text-emerald-700 flex items-center space-x-1.5">
                                  <span>⏰</span>
                                  <span>{sc.scheduledDate}</span>
                                </td>
                                <td className="py-4 px-6 text-center font-bold text-slate-700">
                                  {sc.recipients.toLocaleString('pt-BR')} leads
                                </td>
                                <td className="py-4 px-6 text-right">
                                  <button
                                    onClick={() => {
                                      setScheduledEmails(scheduledEmails.filter(s => s.id !== sc.id));
                                      showToast(`Envio agendado de "${sc.name}" cancelado.`);
                                    }}
                                    className="px-3 py-1 bg-white hover:bg-rose-50 border border-rose-200 text-rose-600 font-bold rounded-md text-xs"
                                  >
                                    Cancelar Envio
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* ======================================================== */}
                  {/* CONTEÚDO DA ABA 4: MODELOS / FLUXOS */}
                  {/* ======================================================== */}
                  {emailTab === 'modelos' && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-4 shadow-2xs">
                      <div className="w-12 h-12 rounded-full bg-[#D7F4FA] text-[#008299] flex items-center justify-center font-bold text-xl mx-auto">
                        📑
                      </div>
                      <h3 className="font-extrabold text-base text-[#1F2D30]">Biblioteca de Modelos BEE & Fluxos</h3>
                      <p className="text-xs text-slate-500 max-w-md mx-auto">
                        Você possui <strong>{beeTemplates.length} modelos prontos</strong> catalogados para campanhas de e-mail marketing e fluxos automatizados.
                      </p>
                      <button
                        onClick={() => navigateTo('bee-templates')}
                        className="bg-[#0080a7] hover:bg-[#006e8f] text-white font-bold px-6 py-2.5 rounded-lg text-xs shadow-sm transition inline-flex items-center space-x-2"
                      >
                        <span>Abrir Catálogo de Modelos Prontos →</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA OFICIAL 2: CATÁLOGO DE MODELOS BEE (/bee_templates 1:1) */}
              {/* ======================================================== */}
              {currentRoute === 'bee-templates' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  {/* Topo de Navegação: Seta voltar, Subtítulo, Título e Ações */}
                  <div className="flex items-center justify-between pb-2">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => navigateTo('emails-sent')}
                          className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-700 font-bold transition cursor-pointer text-lg"
                          title="Voltar para E-mail Marketing"
                        >
                          ←
                        </button>
                        <div>
                          <div className="text-xs text-slate-500 font-medium">
                            Aproveite as inspirações. É só editar o conteúdo do seu jeito.
                          </div>
                          <h1 className="text-3xl font-extrabold text-[#1F2D30] tracking-tight">Modelos prontos</h1>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => {
                          const htmlCode = prompt('Cole seu código HTML completo de email:');
                          if (htmlCode) {
                            showToast('Modelo importado via HTML com sucesso!');
                            navigateTo('emails-sent');
                          }
                        }}
                        className="bg-[#D7F4FA] hover:bg-[#c3eef7] text-[#008299] font-bold px-4 py-2.5 rounded-lg text-xs transition flex items-center space-x-2 shadow-2xs cursor-pointer"
                      >
                        <span className="font-mono font-bold text-sm">&lt;/&gt;</span>
                        <span>Importar com HTML</span>
                      </button>

                      <button
                        onClick={() => {
                          const name = prompt('Nome da nova campanha de e-mail em branco:', 'Campanha em Branco');
                          if (name) {
                            const newDraft = { id: `dr-${Date.now()}`, name, lastEdited: 'Agora' };
                            setDraftEmails([newDraft, ...draftEmails]);
                            showToast(`E-mail "${name}" criado em branco com sucesso!`);
                            navigateTo('emails-sent');
                          }
                        }}
                        className="bg-[#0C3243] hover:bg-slate-900 text-white font-bold px-5 py-2.5 rounded-lg text-xs transition flex items-center space-x-2 shadow-sm cursor-pointer"
                      >
                        <span className="text-sm font-bold">✉</span>
                        <span>Criar E-mail em branco</span>
                      </button>
                    </div>
                  </div>

                  {/* Barra de Busca de Templates */}
                  <div className="pt-1 pb-2">
                    <div className="relative max-w-sm">
                      <input
                        type="text"
                        placeholder="Buscar Template"
                        value={templateSearchQuery}
                        onChange={(e) => setTemplateSearchQuery(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-full pl-4 pr-10 py-2.5 text-xs font-medium focus:outline-none focus:border-[#00A4B8] shadow-2xs"
                      />
                      <span className="absolute right-3.5 top-3 text-slate-400 text-xs pointer-events-none">🔍</span>
                    </div>
                  </div>

                  {/* Grid de Cards dos 8 Modelos Oficiais BEE (4 Colunas 1:1 com a Imagem 2) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
                    {beeTemplates
                      .filter(tpl => !templateSearchQuery || tpl.title.toLowerCase().includes(templateSearchQuery.toLowerCase()))
                      .map((tpl) => (
                        <div
                          key={tpl.id}
                          className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md hover:border-[#00A4B8] transition duration-200 flex flex-col justify-between group"
                        >
                          {/* Miniatura Gráfica Fiel do Template */}
                          <div className="p-4 bg-slate-50 border-b border-slate-100 flex flex-col items-center justify-center relative overflow-hidden h-72">
                            {/* Overlay de Ação no Hover */}
                            <div className="absolute inset-0 bg-[#0C3243]/80 backdrop-blur-2xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center p-6 space-y-3 z-10">
                              <span className="text-white text-xs font-semibold text-center leading-snug">
                                {tpl.desc}
                              </span>
                              <div className="flex items-center space-x-2 w-full pt-2">
                                <button
                                  onClick={() => setPreviewTemplateItem(tpl)}
                                  className="flex-1 bg-white hover:bg-slate-100 text-[#0C3243] font-bold py-2 rounded-lg text-xs text-center transition cursor-pointer shadow-xs"
                                >
                                  Pré-visualizar
                                </button>
                                <button
                                  onClick={() => {
                                    const emailName = prompt(`Nome para sua nova campanha usando o modelo "${tpl.title}":`, `${tpl.title} - Campanha Oficial`);
                                    if (emailName) {
                                      const newDr = {
                                        id: `dr-${Date.now()}`,
                                        name: emailName,
                                        lastEdited: 'Agora'
                                      };
                                      setDraftEmails([newDr, ...draftEmails]);
                                      showToast(`Campanha "${emailName}" criada com sucesso a partir do modelo!`);
                                      navigateTo('emails-sent');
                                    }
                                  }}
                                  className="flex-1 bg-[#00A4B8] hover:bg-[#008a9c] text-white font-bold py-2 rounded-lg text-xs text-center transition cursor-pointer shadow-xs"
                                >
                                  Selecionar
                                </button>
                              </div>
                            </div>

                            {/* Renderização Visual do Envelope / Folha A4 do Modelo */}
                            <div className="w-full max-w-[210px] bg-white rounded-lg shadow-sm border border-slate-200 p-3 text-[9px] text-slate-700 flex flex-col justify-between h-full pointer-events-none select-none">
                              {/* Topo do Template: Logo */}
                              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                                <div className="font-extrabold text-[10px] tracking-wider text-slate-800">
                                  logoipsum
                                </div>
                                <span className="text-[8px] text-slate-400">Ver no navegador</span>
                              </div>

                              {/* Meio: Conteúdo estilizado por tipo */}
                              <div className="py-2 space-y-1.5 my-auto text-center">
                                <div className="font-black text-[11px] leading-tight text-slate-800">
                                  {tpl.id === 'tpl-1' && 'Para quem tem livro novo na área... eBook | Título do seu material'}
                                  {tpl.id === 'tpl-2' && 'Estamos quase lá... Confirme seu e-mail'}
                                  {tpl.id === 'tpl-3' && 'Olá, *|PRIMEIRO_NOME|*! Um prazer te ver por aqui.'}
                                  {tpl.id === 'tpl-4' && 'Fique por dentro das novidades da semana!'}
                                  {tpl.id === 'tpl-5' && 'Que honra ter você conosco! Seu pedido foi confirmado.'}
                                  {tpl.id === 'tpl-6' && 'Novidades exclusivas! Confira a nova coleção de outono.'}
                                  {tpl.id === 'tpl-7' && 'Que felicidade ter você aqui! Seja muito bem-vindo.'}
                                  {tpl.id === 'tpl-8' && 'Ofertas Especiais e Exclusivas para Associados!'}
                                </div>

                                <div className="text-[8px] text-slate-400 line-clamp-2">
                                  Personalize facilmente títulos, imagens, links e botões diretamente no editor BEE.
                                </div>

                                {/* Botão de Ação Colorido */}
                                <div className="pt-1">
                                  <div
                                    style={{ backgroundColor: tpl.color }}
                                    className="text-white font-black text-[9px] py-1.5 px-3 rounded-md uppercase tracking-wider mx-auto w-fit shadow-2xs"
                                  >
                                    {tpl.id === 'tpl-2' ? 'Confirmar e-mail' : 'Clique para ver mais'}
                                  </div>
                                </div>
                              </div>

                              {/* Rodapé do Template */}
                              <div className="pt-2 border-t border-slate-100 text-[8px] text-slate-400 text-center">
                                Sincomércio Guarulhos · FecomercioSP
                              </div>
                            </div>
                          </div>

                          {/* Título do Card abaixo da miniatura (1:1 com a Imagem 2) */}
                          <div className="p-4 text-center">
                            <h4 className="font-bold text-xs text-slate-800 group-hover:text-[#008299] transition">
                              {tpl.title}
                            </h4>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA: CRM / FUNIL KANBAN */}
              {/* ======================================================== */}
              {currentRoute === 'crm' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-rd-grayText uppercase font-semibold">Vender</div>
                      <h1 className="text-2xl font-extrabold text-rd-dark">RD Station CRM - Funil de Vendas</h1>
                    </div>
                    <button onClick={() => setModalOpen('new-deal')} className="bg-emerald-600 text-white font-bold px-4 py-2 rounded-lg text-sm hover:bg-emerald-700 transition shadow">
                      + Nova Oportunidade
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {pipelineStages.map((stage, stageIdx) => {
                      const stageDeals = deals.filter(d => d.stage === stage.id);
                      const stageTotal = stageDeals.reduce((a, b) => a + b.value, 0);

                      return (
                        <div key={stage.id} className="bg-slate-50 rounded-xl p-3 border border-slate-200 flex flex-col h-[580px]">
                          <div className={`border-t-4 ${stage.color} pt-2 mb-2 flex items-center justify-between`}>
                            <span className="font-bold text-xs text-rd-dark uppercase">{stage.title}</span>
                            <span className="text-xs bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full font-bold">{stageDeals.length}</span>
                          </div>
                          <div className="text-xs font-bold text-slate-600 mb-3 bg-white p-2 rounded-lg border border-slate-200 text-center">
                            R$ {stageTotal.toLocaleString('pt-BR')}
                          </div>
                          <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
                            {stageDeals.map((deal) => (
                              <div key={deal.id} className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm hover:shadow-md transition space-y-2">
                                <div className="text-xs font-bold text-sky-800">{deal.lead}</div>
                                <div className="text-[11px] text-slate-500 truncate">{deal.company}</div>
                                <div className="text-xs font-extrabold text-rd-dark">R$ {deal.value.toLocaleString('pt-BR')}</div>
                                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px]">
                                  <span className="text-amber-500">{'★'.repeat(deal.stars)}</span>
                                  {deal.stage !== 'fechamento' ? (
                                    <button
                                      onClick={() => {
                                        const nextStage = pipelineStages[stageIdx + 1];
                                        if (nextStage) {
                                          setDeals(deals.map(d => d.id === deal.id ? { ...d, stage: nextStage.id } : d));
                                          showToast(`Negociação avançou para "${nextStage.title}"!`);
                                        }
                                      }}
                                      className="text-sky-700 font-bold hover:underline"
                                    >
                                      Avançar →
                                    </button>
                                  ) : (
                                    <span className="text-emerald-600 font-extrabold bg-emerald-50 px-2 py-0.5 rounded">Ganho 🏆</span>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            
              {/* ======================================================== */}
              {/* TELA: MÍDIAS SOCIAIS (CALENDÁRIO & POSTAGENS 1:1) */}
              {/* ======================================================== */}
              {currentRoute === 'social' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <div>
                      <div className="text-xs text-rd-grayText uppercase font-semibold">Mídias Sociais</div>
                      <h1 className="text-2xl font-extrabold text-[#002238]">Gestão de Redes Sociais & Publicações</h1>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="bg-slate-100 p-1 rounded-lg flex space-x-1">
                        <button
                          onClick={() => setSocialTab('calendar')}
                          className={`px-4 py-1.5 rounded-md text-xs font-bold transition ${socialTab === 'calendar' ? 'bg-white text-[#002238] shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
                        >
                          📅 Calendário de Publicações
                        </button>
                        <button
                          onClick={() => setSocialTab('new_post')}
                          className={`px-4 py-1.5 rounded-md text-xs font-bold transition ${socialTab === 'new_post' ? 'bg-[#00c5ff] text-[#002238] shadow-xs' : 'text-slate-600 hover:text-slate-900'}`}
                        >
                          + Nova Postagem
                        </button>
                      </div>
                    </div>
                  </div>

                  {socialTab === 'calendar' ? (
                    <div className="space-y-6">
                      {/* Grid de Posts e Calendário */}
                      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
                        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                          <h2 className="text-base font-bold text-[#002238]">Publicações de Novembro 2026</h2>
                          <button
                            onClick={() => setSocialTab('new_post')}
                            className="bg-[#0082c4] hover:bg-sky-700 text-white font-bold px-4 py-2 rounded-lg text-xs shadow-xs transition"
                          >
                            + Agendar Novo Post
                          </button>
                        </div>

                        <div className="divide-y divide-slate-100">
                          {socialPosts.map((post) => (
                            <div key={post.id} className="py-4 flex items-center justify-between hover:bg-slate-50/80 px-2 rounded-lg transition">
                              <div className="flex items-center space-x-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white ${post.network === 'Instagram' ? 'bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600' : post.network === 'LinkedIn' ? 'bg-blue-700' : 'bg-blue-600'}`}>
                                  {post.network[0]}
                                </div>
                                <div>
                                  <div className="font-bold text-sm text-[#002238]">{post.caption}</div>
                                  <div className="text-xs text-slate-400 mt-0.5 flex items-center space-x-2">
                                    <span>Canal: <strong>{post.network}</strong></span>
                                    <span>•</span>
                                    <span>Data: {post.date}</span>
                                    <span>•</span>
                                    <span className="text-emerald-700 font-semibold">{post.engagement}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3">
                                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${post.status === 'Publicado' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-purple-50 text-purple-700 border border-purple-200'}`}>
                                  {post.status}
                                </span>
                                <button onClick={() => showToast(`Exibindo detalhes do post: ${post.caption}`)} className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded font-bold text-xs text-slate-700">
                                  Ver Detalhes
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Editor de Postagem com Live Preview Mockup */
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-5">
                        <h2 className="text-base font-bold text-[#002238]">Compositor de Postagem Oficial</h2>
                        
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-2">Publicar em quais redes sociais?</label>
                          <div className="flex space-x-4 text-xs font-semibold">
                            <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 p-2.5 rounded-xl hover:bg-slate-100 transition">
                              <input type="checkbox" checked={newPostNetworks.instagram} onChange={(e) => setNewPostNetworks({ ...newPostNetworks, instagram: e.target.checked })} className="accent-[#00c5ff]" />
                              <span>📸 Instagram Feed</span>
                            </label>
                            <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 p-2.5 rounded-xl hover:bg-slate-100 transition">
                              <input type="checkbox" checked={newPostNetworks.facebook} onChange={(e) => setNewPostNetworks({ ...newPostNetworks, facebook: e.target.checked })} className="accent-[#00c5ff]" />
                              <span>📘 Facebook</span>
                            </label>
                            <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 p-2.5 rounded-xl hover:bg-slate-100 transition">
                              <input type="checkbox" checked={newPostNetworks.linkedin} onChange={(e) => setNewPostNetworks({ ...newPostNetworks, linkedin: e.target.checked })} className="accent-[#00c5ff]" />
                              <span>💼 LinkedIn</span>
                            </label>
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <label className="block text-xs font-bold text-slate-700">Texto / Legenda da Postagem</label>
                            <button
                              type="button"
                              onClick={() => {
                                setNewPostText("✨ Conheça os novos benefícios exclusivos do Sincomércio Guarulhos para 2026! Planos de saúde coletivos, consultoria jurídica trabalhista e cursos NR com certificado. Garanta o suporte que sua empresa merece. Link na bio! 💼🚀 #SincomercioGuarulhos #VarejoForte #EmpresasSP");
                                showToast("Legenda otimizada gerada pelo Copiloto de IA!");
                              }}
                              className="text-xs font-bold text-purple-700 hover:text-purple-900 flex items-center space-x-1"
                            >
                              <span>✨ Gerar com IA RD Station</span>
                            </button>
                          </div>
                          <textarea
                            rows="5"
                            value={newPostText}
                            onChange={(e) => setNewPostText(e.target.value)}
                            className="w-full border border-slate-300 rounded-xl p-3 text-sm focus:outline-none focus:border-[#00c5ff]"
                            placeholder="Escreva sua legenda aqui..."
                          ></textarea>
                          <div className="text-right text-[11px] text-slate-400 mt-1">{newPostText.length} / 2.200 caracteres</div>
                        </div>

                        <div className="pt-2 flex items-center justify-end space-x-3 border-t border-slate-100">
                          <button
                            type="button"
                            onClick={() => {
                              showToast("Rascunho da postagem salvo com sucesso!");
                              setSocialTab('calendar');
                            }}
                            className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50"
                          >
                            Salvar Rascunho
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const newPost = {
                                id: `sp-${Date.now()}`,
                                network: newPostNetworks.instagram ? 'Instagram' : 'LinkedIn',
                                date: 'Agora mesmo',
                                status: 'Publicado',
                                caption: newPostText.slice(0, 45) + '...',
                                engagement: '1 curtida recente'
                              };
                              setSocialPosts([newPost, ...socialPosts]);
                              showToast("Postagem publicada com sucesso em todos os canais selecionados!");
                              setSocialTab('calendar');
                            }}
                            className="bg-[#0082c4] hover:bg-sky-700 text-white font-bold px-6 py-2 rounded-lg text-xs shadow-xs transition"
                          >
                            🚀 Publicar Agora
                          </button>
                        </div>
                      </div>

                      {/* Mockup do Instagram ao Vivo */}
                      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col items-center">
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Pré-visualização ao vivo no Instagram</div>
                        <div className="w-[320px] bg-white border border-slate-300 rounded-2xl shadow-xl overflow-hidden text-xs">
                          <div className="p-3 flex items-center justify-between border-b border-slate-100">
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 rounded-full bg-sky-800 text-white flex items-center justify-center font-bold text-xs">SG</div>
                              <div>
                                <div className="font-bold text-slate-900">sincomerciodeguarulhos</div>
                                <div className="text-[10px] text-slate-400">Guarulhos, São Paulo</div>
                              </div>
                            </div>
                            <span className="text-slate-400">•••</span>
                          </div>

                          <div className="w-full h-64 bg-gradient-to-br from-sky-900 to-[#002238] flex items-center justify-center p-6 text-center text-white font-bold">
                            <div>
                              <div className="text-2xl mb-2">🏢</div>
                              <div className="text-sm">Sincomércio Guarulhos</div>
                              <div className="text-[11px] opacity-80 mt-1">Convenções & Benefícios 2026</div>
                            </div>
                          </div>

                          <div className="p-3 space-y-2">
                            <div className="flex items-center justify-between text-base">
                              <div className="flex space-x-3"><span>❤️</span><span>💬</span><span>📤</span></div>
                              <span>🔖</span>
                            </div>
                            <div className="text-[11px]">
                              <strong className="text-slate-900">sincomerciodeguarulhos</strong>{' '}
                              <span className="text-slate-700">{newPostText}</span>
                            </div>
                            <div className="text-[10px] text-slate-400">Há poucos instantes</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA: ANÁLISE DE CANAIS & RELATÓRIOS (1:1 COM RD STATION) */}
              {/* ======================================================== */}
              {currentRoute === 'analytics' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <div>
                      <div className="text-xs text-rd-grayText uppercase font-semibold">Análise</div>
                      <h1 className="text-2xl font-extrabold text-[#002238]">Análise de Performance de Canais</h1>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="border border-slate-300 rounded-lg px-3.5 py-1.5 bg-white text-xs font-semibold text-slate-700 shadow-2xs">
                        📅 {analyticsPeriod}
                      </div>
                      <button onClick={handleExportCSV} className="border border-slate-300 text-slate-700 font-bold px-3 py-1.5 rounded-lg text-xs hover:bg-slate-50 transition">
                        Exportar Relatório CSV
                      </button>
                    </div>
                  </div>

                  {/* 4 Big Numbers */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Visitas Totais</div>
                      <div className="text-3xl font-extrabold text-[#002238] my-1">244</div>
                      <div className="text-xs font-bold text-emerald-600">↑ +12% vs mês anterior</div>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Leads Convertidos</div>
                      <div className="text-3xl font-extrabold text-[#002238] my-1">110</div>
                      <div className="text-xs font-bold text-emerald-600">Taxa de Conversão: 45,08%</div>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Oportunidades Geradas</div>
                      <div className="text-3xl font-extrabold text-[#002238] my-1">2</div>
                      <div className="text-xs font-bold text-slate-500">Taxa: 1,82%</div>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
                      <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Vendas Fechadas</div>
                      <div className="text-3xl font-extrabold text-[#002238] my-1">0</div>
                      <div className="text-xs font-bold text-slate-400">R$ 0,00 faturados</div>
                    </div>
                  </div>

                  {/* Tabela dos 10 Canais Oficiais do RD Station */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs">
                    <h2 className="text-base font-bold text-[#002238] mb-4">Detalhamento por Canal de Tráfego</h2>
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-500 uppercase">
                        <tr>
                          <th className="py-3 px-4">Canal</th>
                          <th className="py-3 px-4">Visitas</th>
                          <th className="py-3 px-4">Leads</th>
                          <th className="py-3 px-4">Taxa de Conversão</th>
                          <th className="py-3 px-4">Oportunidades</th>
                          <th className="py-3 px-4 text-right">Ação</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium">
                        {[
                          { canal: 'Tráfego Direto', visitas: 85, leads: 42, taxa: '49,41%', op: 1 },
                          { canal: 'Email Marketing', visitas: 44, leads: 28, taxa: '63,64%', op: 1 },
                          { canal: 'Referências (Sites Parceiros)', visitas: 35, leads: 16, taxa: '45,71%', op: 0 },
                          { canal: 'Redes Sociais (Instagram / Face)', visitas: 30, leads: 12, taxa: '40,00%', op: 0 },
                          { canal: 'Busca Orgânica (Google)', visitas: 24, leads: 8, taxa: '33,33%', op: 0 },
                          { canal: 'Mídia Paga (Google Ads)', visitas: 18, leads: 4, taxa: '22,22%', op: 0 },
                          { canal: 'Display Ads', visitas: 4, leads: 0, taxa: '0,00%', op: 0 },
                          { canal: 'Outras Publicidades', visitas: 2, leads: 0, taxa: '0,00%', op: 0 },
                          { canal: 'Outros Canais', visitas: 2, leads: 0, taxa: '0,00%', op: 0 },
                          { canal: 'Origem Desconhecida', visitas: 0, leads: 0, taxa: '0,00%', op: 0 },
                        ].map((row) => (
                          <tr key={row.canal} className="hover:bg-slate-50/70 transition">
                            <td className="py-3 px-4 font-bold text-[#002238] flex items-center space-x-2">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#0082c4]"></span>
                              <span>{row.canal}</span>
                            </td>
                            <td className="py-3 px-4 text-slate-700 font-bold">{row.visitas}</td>
                            <td className="py-3 px-4 text-emerald-700 font-extrabold">{row.leads}</td>
                            <td className="py-3 px-4 text-sky-800 font-bold">{row.taxa}</td>
                            <td className="py-3 px-4 text-slate-700">{row.op}</td>
                            <td className="py-3 px-4 text-right">
                              <button onClick={() => showToast(`Filtrando leads de ${row.canal}`)} className="text-[#0082c4] font-bold hover:underline">
                                Ver Leads
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA: HIGIENIZAÇÃO / VALIDADOR DE EMAIL (NOVO) */}
              {/* ======================================================== */}
              {currentRoute === 'email_validator' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <div>
                      <div className="text-xs text-rd-grayText uppercase font-semibold">Qualidade da Base</div>
                      <h1 className="text-2xl font-extrabold text-[#002238]">Higienização da Base & Validador de E-mails</h1>
                    </div>
                    <button
                      onClick={() => showToast("Validação e limpeza automática de e-mails concluída!")}
                      className="bg-[#0082c4] hover:bg-sky-700 text-white font-bold px-5 py-2 rounded-lg text-xs shadow-2xs transition"
                    >
                      ✓ Limpar Contatos Inválidos
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white border border-emerald-200 rounded-2xl p-6 shadow-2xs">
                      <div className="text-xs font-bold text-emerald-700 uppercase">E-mails Válidos (Entregáveis)</div>
                      <div className="text-3xl font-extrabold text-emerald-800 my-2">98,4%</div>
                      <div className="text-xs text-slate-500">43.296 contatos com caixa postal ativa e MX comprovado.</div>
                    </div>
                    <div className="bg-white border border-amber-200 rounded-2xl p-6 shadow-2xs">
                      <div className="text-xs font-bold text-amber-700 uppercase">E-mails Suspeitos</div>
                      <div className="text-3xl font-extrabold text-amber-800 my-2">1,2%</div>
                      <div className="text-xs text-slate-500">528 contatos corporativos com proteção rígida de firewall.</div>
                    </div>
                    <div className="bg-white border border-red-200 rounded-2xl p-6 shadow-2xs">
                      <div className="text-xs font-bold text-red-700 uppercase">E-mails Inválidos / Inexistentes</div>
                      <div className="text-3xl font-extrabold text-red-800 my-2">0,4%</div>
                      <div className="text-xs text-slate-500">177 contatos com domínio expirado ou caixa cheia.</div>
                    </div>
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* TELA: CONFIGURAÇÕES GLOBAIS DA CONTA (1:1 COM RD STATION) */}
              {/* ======================================================== */}
              {currentRoute === 'settings' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <div>
                      <div className="text-xs text-rd-grayText uppercase font-semibold">Configurações</div>
                      <h1 className="text-2xl font-extrabold text-[#002238]">Configurações da Conta & Domínios</h1>
                    </div>
                    <div className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
                      ID da Conta: <strong className="text-sky-800 font-mono">651772</strong>
                    </div>
                  </div>

                  {/* Abas */}
                  <div className="flex border-b border-slate-200 space-x-6 text-sm font-bold">
                    <button
                      onClick={() => setSettingsTab('geral')}
                      className={`pb-2.5 transition ${settingsTab === 'geral' ? 'border-b-2 border-[#00c5ff] text-[#002238]' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                      Dados Gerais da Empresa
                    </button>
                    <button
                      onClick={() => setSettingsTab('usuarios')}
                      className={`pb-2.5 transition ${settingsTab === 'usuarios' ? 'border-b-2 border-[#00c5ff] text-[#002238]' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                      Usuários & Permissões ({teamUsers.length})
                    </button>
                    <button
                      onClick={() => setSettingsTab('dominios')}
                      className={`pb-2.5 transition ${settingsTab === 'dominios' ? 'border-b-2 border-[#00c5ff] text-[#002238]' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                      Domínios & DNS
                    </button>
                    <button
                      onClick={() => setSettingsTab('integracoes')}
                      className={`pb-2.5 transition ${settingsTab === 'integracoes' ? 'border-b-2 border-[#00c5ff] text-[#002238]' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                      Código de Monitoramento & Integrações
                    </button>
                  </div>

                  {settingsTab === 'geral' && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4 max-w-2xl text-xs">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Nome da Conta / Razão Social</label>
                        <input type="text" value={accountName} onChange={(e) => setAccountName(e.target.value)} className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold" />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Site Oficial</label>
                        <input type="text" defaultValue="https://www.sincomercioguarulhos.com.br" className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Fuso Horário</label>
                          <select defaultValue="America/Sao_Paulo" className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold">
                            <option value="America/Sao_Paulo">(GMT-03:00) Brasília / São Paulo</option>
                          </select>
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Moeda</label>
                          <select defaultValue="BRL" className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold">
                            <option value="BRL">Real Brasileiro (BRL - R$)</option>
                          </select>
                        </div>
                      </div>
                      <div className="pt-2 flex justify-end">
                        <button onClick={() => showToast("Dados da conta salvos com sucesso!")} className="bg-[#0082c4] text-white font-bold px-6 py-2 rounded-lg text-xs hover:bg-sky-700 transition">
                          Salvar Alterações
                        </button>
                      </div>
                    </div>
                  )}

                  {settingsTab === 'usuarios' && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                        <h2 className="text-sm font-bold text-[#002238]">Usuários Cadastrados com Acesso ao RD Marketing</h2>
                        <button
                          onClick={() => {
                            const name = prompt("Nome do novo usuário:");
                            const email = prompt("E-mail do novo usuário:");
                            if (name && email) {
                              setTeamUsers([...teamUsers, { id: `u-${Date.now()}`, name, email, role: 'Marketing', status: 'Ativo' }]);
                              showToast(`Convite de acesso enviado para ${email}!`);
                            }
                          }}
                          className="bg-[#0082c4] text-white font-bold px-4 py-1.5 rounded-lg text-xs hover:bg-sky-700 transition"
                        >
                          + Convidar Novo Usuário
                        </button>
                      </div>
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-500 uppercase">
                          <tr>
                            <th className="py-2.5 px-3">Nome</th>
                            <th className="py-2.5 px-3">E-mail</th>
                            <th className="py-2.5 px-3">Perfil de Acesso</th>
                            <th className="py-2.5 px-3">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {teamUsers.map((u) => (
                            <tr key={u.id} className="hover:bg-slate-50/70">
                              <td className="py-3 px-3 font-bold text-[#002238]">{u.name}</td>
                              <td className="py-3 px-3 text-slate-600">{u.email}</td>
                              <td className="py-3 px-3 font-semibold text-sky-800">{u.role}</td>
                              <td className="py-3 px-3"><span className="bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-full border border-emerald-200">{u.status}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {settingsTab === 'dominios' && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-6 text-xs">
                      <div className="border border-slate-200 rounded-xl p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-sm font-bold text-[#002238]">Domínio de E-mail (Disparo de Campanhas)</div>
                            <div className="text-slate-500 mt-0.5">sincomercioguarulhos.com.br</div>
                          </div>
                          <span className="bg-emerald-50 text-emerald-700 font-bold px-3 py-1 rounded-full border border-emerald-200">✓ SPF & DKIM Verificados</span>
                        </div>
                      </div>

                      <div className="border border-slate-200 rounded-xl p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-sm font-bold text-[#002238]">Subdomínio de Landing Pages</div>
                            <div className="text-slate-500 mt-0.5">conteudo.sincomercioguarulhos.com.br (CNAME apontado)</div>
                          </div>
                          <span className="bg-emerald-50 text-emerald-700 font-bold px-3 py-1 rounded-full border border-emerald-200">✓ Certificado SSL Ativo</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {settingsTab === 'integracoes' && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4 text-xs">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Código de Monitoramento Oficial (Tracking Script)</label>
                        <textarea
                          readOnly
                          rows="3"
                          value={`<script type="text/javascript" async src="https://d335luupugsy2.cloudfront.net/js/loader-scripts/48912389-9182-4112-bb28-291823918238-loader.js"><\/script>`}
                          className="w-full bg-slate-50 font-mono text-[11px] border border-slate-300 rounded-lg p-2.5 text-slate-700"
                        ></textarea>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-2">
                        <div className="p-3 border border-slate-200 rounded-xl bg-slate-50">
                          <div className="font-bold text-[#002238]">Google Analytics 4 (GA4)</div>
                          <div className="text-slate-500 text-[11px] font-mono mt-1">ID: G-ZTT0L9XH9Y (Conectado ✓)</div>
                        </div>
                        <div className="p-3 border border-slate-200 rounded-xl bg-slate-50">
                          <div className="font-bold text-[#002238]">Meta Pixel & Instagram</div>
                          <div className="text-slate-500 text-[11px] font-mono mt-1">Conta: @sincomerciodeguarulhos (Conectado ✓)</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ======================================================== */}
              {/* 1. PÁGINA DEDICADA: INSERIR LEAD (/leads/novo 1:1) */}
              {/* ======================================================== */}
              {currentRoute === 'new-lead-page' && (
                <div className="p-8 max-w-4xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  <div className="flex items-center space-x-2 text-xs text-slate-500 pb-1">
                    <button onClick={() => navigateTo('leads')} className="text-[#0077b6] hover:underline font-bold flex items-center space-x-1 cursor-pointer">
                      <span>← Voltar para a Base de Leads</span>
                    </button>
                    <span>/</span>
                    <span className="font-semibold text-slate-700">Inserir Lead</span>
                  </div>

                  <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                    <div>
                      <h1 className="text-3xl font-extrabold text-[#1F2D30] tracking-tight">Inserir Lead</h1>
                      <p className="text-xs text-slate-500 mt-1">Cadastre manualmente um novo contato na sua base do RD Station.</p>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xs space-y-6">
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      if (!newLeadForm.email || !newLeadForm.name) return;
                      const created = {
                        id: `lead-${Date.now()}`,
                        name: newLeadForm.name,
                        email: newLeadForm.email,
                        company: newLeadForm.company || 'Empresa não informada',
                        jobTitle: newLeadForm.jobTitle || 'Contato Comercial',
                        phone: newLeadForm.mobilePhone || newLeadForm.phone || '(11) 99999-9999',
                        stage: newLeadForm.stage || 'Lead',
                        profile: 'B',
                        score: 25,
                        owner: newLeadForm.owner || 'Sem dono',
                        tags: newLeadForm.tags.split(',').map(t => t.trim()).filter(Boolean),
                        lastConversion: 'Agora mesmo'
                      };
                      setLeads([created, ...leads]);
                      setSelectedLeadId(created.id);
                      showToast(`Lead "${created.name}" cadastrado com sucesso!`);
                      navigateTo('lead-detail');
                    }} className="space-y-5 text-xs">

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">E-mail do Lead *</label>
                          <input
                            type="email"
                            required
                            placeholder="exemplo@empresa.com.br"
                            value={newLeadForm.email}
                            onChange={(e) => setNewLeadForm({ ...newLeadForm, email: e.target.value })}
                            className="w-full border border-slate-300 rounded-lg p-2.5 text-xs focus:outline-none focus:border-[#00A4B8]"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Nome Completo *</label>
                          <input
                            type="text"
                            required
                            placeholder="Ex: Carlos Eduardo Ramos"
                            value={newLeadForm.name}
                            onChange={(e) => setNewLeadForm({ ...newLeadForm, name: e.target.value })}
                            className="w-full border border-slate-300 rounded-lg p-2.5 text-xs focus:outline-none focus:border-[#00A4B8]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Telefone Celular</label>
                          <input
                            type="text"
                            placeholder="+55 (11) 99999-9999"
                            value={newLeadForm.mobilePhone}
                            onChange={(e) => setNewLeadForm({ ...newLeadForm, mobilePhone: e.target.value })}
                            className="w-full border border-slate-300 rounded-lg p-2.5 text-xs focus:outline-none focus:border-[#00A4B8]"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Telefone Fixo</label>
                          <input
                            type="text"
                            placeholder="(11) 2400-0000"
                            value={newLeadForm.phone}
                            onChange={(e) => setNewLeadForm({ ...newLeadForm, phone: e.target.value })}
                            className="w-full border border-slate-300 rounded-lg p-2.5 text-xs focus:outline-none focus:border-[#00A4B8]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Empresa</label>
                          <input
                            type="text"
                            placeholder="Razão Social ou Nome Fantasia"
                            value={newLeadForm.company}
                            onChange={(e) => setNewLeadForm({ ...newLeadForm, company: e.target.value })}
                            className="w-full border border-slate-300 rounded-lg p-2.5 text-xs focus:outline-none focus:border-[#00A4B8]"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Cargo</label>
                          <input
                            type="text"
                            placeholder="Ex: Diretor de RH, Gerente Contábil..."
                            value={newLeadForm.jobTitle}
                            onChange={(e) => setNewLeadForm({ ...newLeadForm, jobTitle: e.target.value })}
                            className="w-full border border-slate-300 rounded-lg p-2.5 text-xs focus:outline-none focus:border-[#00A4B8]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Estágio no Funil</label>
                          <select
                            value={newLeadForm.stage}
                            onChange={(e) => setNewLeadForm({ ...newLeadForm, stage: e.target.value })}
                            className="w-full border border-slate-300 rounded-lg p-2.5 text-xs bg-white font-medium focus:outline-none focus:border-[#00A4B8]"
                          >
                            <option value="Lead">Lead</option>
                            <option value="Lead Qualificado">Lead Qualificado</option>
                            <option value="Oportunidade">Oportunidade ★</option>
                            <option value="Cliente">Cliente</option>
                          </select>
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Dono do Lead (Responsável Comercial)</label>
                          <select
                            value={newLeadForm.owner}
                            onChange={(e) => setNewLeadForm({ ...newLeadForm, owner: e.target.value })}
                            className="w-full border border-slate-300 rounded-lg p-2.5 text-xs bg-white font-medium focus:outline-none focus:border-[#00A4B8]"
                          >
                            <option value="Sem dono">Sem dono atribuído</option>
                            <option value="Silas Ferreira">Silas Ferreira</option>
                            <option value="Ana Paula Botelho">Ana Paula Botelho</option>
                            <option value="Claudinei Santos">Claudinei Santos</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Tags (separadas por vírgula)</label>
                        <input
                          type="text"
                          placeholder="Ex: prospect_2026, varejo_guarulhos, contato_direto"
                          value={newLeadForm.tags}
                          onChange={(e) => setNewLeadForm({ ...newLeadForm, tags: e.target.value })}
                          className="w-full border border-slate-300 rounded-lg p-2.5 text-xs focus:outline-none focus:border-[#00A4B8]"
                        />
                      </div>

                      <div className="bg-[#F0F8FB] border border-sky-200 rounded-xl p-4 space-y-2">
                        <label className="flex items-start space-x-2.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={newLeadForm.lgpdConsent}
                            onChange={(e) => setNewLeadForm({ ...newLeadForm, lgpdConsent: e.target.checked })}
                            className="mt-0.5 rounded text-[#00A4B8]"
                          />
                          <div className="text-[11px] text-slate-700">
                            <strong className="block text-slate-900 mb-0.5">Consentimento para Comunicação (LGPD)</strong>
                            Declaro que este contato forneceu autorização prévia, livre e inequívoca para o recebimento de e-mails informativos, convocações e campanhas institucionais.
                          </div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => navigateTo('leads')}
                          className="px-5 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold rounded-lg text-xs cursor-pointer"
                        >
                          Cancelar
                        </button>
                        <div className="flex items-center space-x-3">
                          <button
                            type="button"
                            onClick={() => {
                              if (!newLeadForm.email || !newLeadForm.name) {
                                showToast('Preencha E-mail e Nome para salvar.');
                                return;
                              }
                              const created = {
                                id: `lead-${Date.now()}`,
                                name: newLeadForm.name,
                                email: newLeadForm.email,
                                company: newLeadForm.company || 'Empresa não informada',
                                jobTitle: newLeadForm.jobTitle || 'Contato Comercial',
                                phone: newLeadForm.mobilePhone || newLeadForm.phone || '(11) 99999-9999',
                                stage: newLeadForm.stage || 'Lead',
                                profile: 'B',
                                score: 25,
                                owner: newLeadForm.owner || 'Sem dono',
                                tags: newLeadForm.tags.split(',').map(t => t.trim()).filter(Boolean),
                                lastConversion: 'Agora mesmo'
                              };
                              setLeads([created, ...leads]);
                              showToast(`Lead "${created.name}" salvo na base!`);
                              navigateTo('leads');
                            }}
                            className="px-5 py-2.5 bg-white border border-[#0080a7] text-[#0080a7] hover:bg-sky-50 font-bold rounded-lg text-xs transition cursor-pointer"
                          >
                            Salvar
                          </button>
                          <button
                            type="submit"
                            className="px-6 py-2.5 bg-[#0080a7] hover:bg-[#006e8f] text-white font-bold rounded-lg text-xs shadow-sm transition cursor-pointer"
                          >
                            Salvar e avançar para a ficha do lead →
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* 2. PÁGINA DEDICADA: EXPORTAÇÕES DE LEADS (/leads/exportacoes 1:1) */}
              {/* ======================================================== */}
              {currentRoute === 'lead-exports-page' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  <div className="flex items-center space-x-2 text-xs text-slate-500 pb-1">
                    <button onClick={() => navigateTo('leads')} className="text-[#0077b6] hover:underline font-bold flex items-center space-x-1 cursor-pointer">
                      <span>← Base de Leads</span>
                    </button>
                    <span>/</span>
                    <span className="font-semibold text-slate-700">Exportações de Leads</span>
                  </div>

                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <div>
                      <h1 className="text-3xl font-extrabold text-[#1F2D30] tracking-tight">Exportações de Leads</h1>
                      <p className="text-xs text-slate-500 mt-1">Histórico dos arquivos gerados para download a partir da base e segmentações.</p>
                    </div>
                    <button
                      onClick={() => setModalOpen('export-leads')}
                      className="bg-[#0080a7] hover:bg-[#006e8f] text-white font-bold px-5 py-2.5 rounded-lg text-xs transition flex items-center space-x-2 shadow-sm cursor-pointer"
                    >
                      <span className="text-base font-black">+</span>
                      <span>Nova Exportação</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {exportHistory.map((exp) => (
                      <div key={exp.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4 hover:shadow-xs transition">
                        <div className="flex items-start justify-between">
                          <span className="bg-sky-50 text-[#008299] border border-sky-200 font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase">
                            {exp.origin}
                          </span>
                          <span className="bg-[#E1F7EC] text-[#0E8A4C] border border-emerald-200 text-[10px] font-black px-2.5 py-0.5 rounded-full">
                            {exp.status}
                          </span>
                        </div>

                        <div>
                          <h4 className="font-bold text-sm text-[#1F2D30]">{exp.name}</h4>
                          <div className="text-[11px] text-slate-500 mt-2 space-y-1">
                            <div>📅 <strong>Data:</strong> {exp.date}</div>
                            <div>👤 <strong>Solicitante:</strong> {exp.user}</div>
                            <div>📊 <strong>Contatos:</strong> {exp.count.toLocaleString('pt-BR')} registros ({exp.fieldsCount} colunas exportadas)</div>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            handleExportCSV();
                            showToast(`Download de "${exp.name}" concluído!`);
                          }}
                          className="w-full py-2 bg-[#FAFBFB] hover:bg-sky-50 border border-slate-300 hover:border-[#0080a7] text-[#0080a7] font-bold rounded-lg text-xs transition flex items-center justify-center space-x-2 cursor-pointer shadow-2xs"
                        >
                          <span>📥</span>
                          <span>Baixar Planilha CSV</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* 3. PÁGINA DEDICADA: IMPORTAÇÕES DE CONTATOS (/contact_imports 1:1) */}
              {/* ======================================================== */}
              {currentRoute === 'contact-imports-page' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  <div className="flex items-center space-x-2 text-xs text-slate-500 pb-1">
                    <button onClick={() => navigateTo('leads')} className="text-[#0077b6] hover:underline font-bold flex items-center space-x-1 cursor-pointer">
                      <span>← Base de Leads</span>
                    </button>
                    <span>/</span>
                    <span className="font-semibold text-slate-700">Importações de Contatos</span>
                  </div>

                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <div>
                      <h1 className="text-3xl font-extrabold text-[#1F2D30] tracking-tight">Importações de Contatos</h1>
                      <p className="text-xs text-slate-500 mt-1">Acompanhe o processamento de planilhas e a inclusão de contatos na sua base.</p>
                    </div>
                    <button
                      onClick={() => navigateTo('new-contact-import-page')}
                      className="bg-[#0080a7] hover:bg-[#006e8f] text-white font-bold px-5 py-2.5 rounded-lg text-xs transition flex items-center space-x-2 shadow-sm cursor-pointer"
                    >
                      <span className="text-base font-black">+</span>
                      <span>Importar Leads</span>
                    </button>
                  </div>

                  <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#FAFBFB] border-b border-slate-200 font-bold text-slate-500 uppercase text-[11px] tracking-wider">
                        <tr>
                          <th className="py-4 px-6">ARQUIVO / NOME</th>
                          <th className="py-4 px-4">ENVIADO POR</th>
                          <th className="py-4 px-4">TAG APLICADA</th>
                          <th className="py-4 px-4 text-center">ATUALIZADOS</th>
                          <th className="py-4 px-4 text-center">INVÁLIDOS</th>
                          <th className="py-4 px-4 text-center">NOVOS LEADS</th>
                          <th className="py-4 px-4 text-center">STATUS</th>
                          <th className="py-4 px-6 text-right">AÇÕES</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {importHistory.map((imp) => (
                          <tr key={imp.id} className="hover:bg-slate-50/80 transition">
                            <td className="py-4 px-6 font-bold text-slate-800">
                              <div className="flex items-center space-x-2.5">
                                <span className="text-base">📄</span>
                                <span className="text-xs">{imp.name}</span>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-slate-600">
                              <div className="font-semibold text-xs">{imp.user}</div>
                              <div className="text-[10px] text-slate-400 font-mono">{imp.date}</div>
                            </td>
                            <td className="py-4 px-4">
                              <span className="bg-sky-50 text-[#008299] border border-sky-200 px-2.5 py-1 rounded-full text-[11px] font-semibold">
                                {imp.tag}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-center font-bold text-slate-700">
                              {imp.updated}
                            </td>
                            <td className="py-4 px-4 text-center font-bold text-slate-400">
                              {imp.invalid}
                            </td>
                            <td className="py-4 px-4 text-center font-black text-emerald-700 text-sm">
                              +{imp.added}
                            </td>
                            <td className="py-4 px-4 text-center">
                              <span className="bg-[#E1F7EC] text-[#0E8A4C] border border-emerald-200 px-3 py-1 rounded-full text-[10px] font-black uppercase">
                                {imp.status}
                              </span>
                            </td>
                            <td className="py-4 px-6 text-right whitespace-nowrap">
                              <button
                                onClick={() => showToast(`Exibindo detalhes da importação ${imp.name}`)}
                                className="px-3 py-1.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold rounded text-xs cursor-pointer shadow-2xs mr-2"
                              >
                                Detalhes
                              </button>
                              <button
                                onClick={handleExportCSV}
                                className="px-3 py-1.5 bg-white hover:bg-sky-50 border border-slate-200 text-[#0077b6] font-bold rounded text-xs cursor-pointer shadow-2xs"
                                title="Baixar relatório de importação"
                              >
                                📥 Baixar
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* 4. PÁGINA DEDICADA: ASSISTENTE DE IMPORTAÇÃO (/contact_imports/new 1:1) */}
              {/* ======================================================== */}
              {currentRoute === 'new-contact-import-page' && (
                <div className="p-8 max-w-4xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  <div className="flex items-center space-x-2 text-xs text-slate-500 pb-1">
                    <button onClick={() => navigateTo('contact-imports-page')} className="text-[#0077b6] hover:underline font-bold flex items-center space-x-1 cursor-pointer">
                      <span>← Voltar para Histórico de Importações</span>
                    </button>
                    <span>/</span>
                    <span className="font-semibold text-slate-700">Nova Importação</span>
                  </div>

                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <div>
                      <h1 className="text-3xl font-extrabold text-[#1F2D30] tracking-tight">Importar Lista de Contatos</h1>
                      <p className="text-xs text-slate-500 mt-1">Carregue sua planilha nos formatos .CSV ou .XLSX para inclusão de contatos na base.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 border-b border-slate-200 pb-4 text-xs font-bold text-center">
                    <div className={`p-2.5 rounded-lg flex items-center justify-center space-x-2 ${importStep === 1 ? 'bg-[#0080a7] text-white shadow-xs' : 'bg-slate-100 text-slate-600'}`}>
                      <span>1. Envie o arquivo</span>
                    </div>
                    <div className={`p-2.5 rounded-lg flex items-center justify-center space-x-2 ${importStep === 2 ? 'bg-[#0080a7] text-white shadow-xs' : 'bg-slate-100 text-slate-600'}`}>
                      <span>2. Combine os campos</span>
                    </div>
                    <div className={`p-2.5 rounded-lg flex items-center justify-center space-x-2 ${importStep === 3 ? 'bg-[#0080a7] text-white shadow-xs' : 'bg-slate-100 text-slate-600'}`}>
                      <span>3. Organize os Leads</span>
                    </div>
                  </div>

                  {importStep === 1 && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xs space-y-6">
                      <div
                        onClick={() => {
                          showToast('Arquivo "Mailing_Empresas_Associadas_2026.csv" selecionado com sucesso!');
                          setImportStep(2);
                        }}
                        className="border-2 border-dashed border-[#00A4B8] hover:border-[#006e8f] bg-[#F0F8FB] hover:bg-sky-50 rounded-2xl p-10 text-center cursor-pointer transition space-y-3"
                      >
                        <div className="text-4xl text-[#0080a7]">📁</div>
                        <div className="font-extrabold text-sm text-[#1F2D30]">Clique ou arraste seu arquivo .CSV ou .XLSX aqui</div>
                        <p className="text-xs text-slate-500">Tamanho máximo permitido: 100MB. Suporte a codificação UTF-8.</p>
                      </div>

                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs space-y-2 text-slate-600">
                        <div className="font-bold text-slate-800">Dicas importantes para uma importação perfeita:</div>
                        <ul className="list-disc list-inside space-y-1 text-[11px] leading-relaxed">
                          <li>A primeira linha deve conter os cabeçalhos de cada coluna (Nome, Email, Telefone, Empresa...).</li>
                          <li>Telefones com DDD no formato padrão brasileiro (ex: 11999999999 ou +5511999999999).</li>
                          <li>Certifique-se de que a coluna de E-mail não possua espaços ou caracteres especiais.</li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {importStep === 2 && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xs space-y-5">
                      <h3 className="font-extrabold text-sm text-[#1F2D30]">Combine as colunas do seu arquivo com os campos do RD Station</h3>
                      <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100 text-xs">
                        <div className="p-3 bg-[#FAFBFB] font-bold text-slate-500 grid grid-cols-2">
                          <span>Coluna na sua Planilha</span>
                          <span>Propriedade no RD Station</span>
                        </div>
                        <div className="p-3 grid grid-cols-2 items-center">
                          <span className="font-semibold text-slate-800">E-mail Comercial</span>
                          <span className="font-bold text-[#0080a7]">→ E-mail (email) [Mapeado ✓]</span>
                        </div>
                        <div className="p-3 grid grid-cols-2 items-center">
                          <span className="font-semibold text-slate-800">Nome Completo</span>
                          <span className="font-bold text-[#0080a7]">→ Nome Completo (name) [Mapeado ✓]</span>
                        </div>
                        <div className="p-3 grid grid-cols-2 items-center">
                          <span className="font-semibold text-slate-800">Telefone / WhatsApp</span>
                          <span className="font-bold text-[#0080a7]">→ Telefone Celular (mobile_phone) [Mapeado ✓]</span>
                        </div>
                        <div className="p-3 grid grid-cols-2 items-center">
                          <span className="font-semibold text-slate-800">Razão Social</span>
                          <span className="font-bold text-[#0080a7]">→ Empresa (company) [Mapeado ✓]</span>
                        </div>
                      </div>

                      <div className="flex justify-between pt-4 border-t border-slate-100">
                        <button onClick={() => setImportStep(1)} className="px-4 py-2 border border-slate-300 rounded-lg font-bold text-xs">Voltar</button>
                        <button onClick={() => setImportStep(3)} className="px-5 py-2 bg-[#0080a7] text-white font-bold rounded-lg text-xs">Avançar para Organização →</button>
                      </div>
                    </div>
                  )}

                  {importStep === 3 && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xs space-y-5 text-xs">
                      <h3 className="font-extrabold text-sm text-[#1F2D30]">Defina as tags e confirme a conformidade LGPD</h3>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Tag para os contatos importados *</label>
                        <input
                          type="text"
                          defaultValue="importacao_mailing_associados_2026"
                          className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:border-[#00A4B8]"
                        />
                      </div>

                      <div className="bg-[#F0F8FB] border border-sky-200 rounded-xl p-4">
                        <label className="flex items-start space-x-2.5 cursor-pointer">
                          <input type="checkbox" defaultChecked className="mt-0.5 rounded text-[#00A4B8]" />
                          <div className="text-[11px] text-slate-700 leading-relaxed">
                            <strong className="block text-slate-900 mb-0.5">Confirmação de Consentimento Legal</strong>
                            Confirmo que todos os contatos contidos nesta lista possuem relação comercial ou consentiram previamente em receber comunicações desta empresa, nos termos da Lei Geral de Proteção de Dados (LGPD).
                          </div>
                        </label>
                      </div>

                      <div className="flex justify-between pt-4 border-t border-slate-100">
                        <button onClick={() => setImportStep(2)} className="px-4 py-2 border border-slate-300 rounded-lg font-bold text-xs">Voltar</button>
                        <button
                          onClick={() => {
                            const newImport = {
                              id: `imp-${Date.now()}`,
                              name: 'Mailing_Empresas_Associadas_2026.csv',
                              date: 'Agora mesmo · (GMT -03:00)',
                              user: 'comunicacao@sincomercioguarulhos.com.br',
                              tag: 'importacao_mailing_associados_2026',
                              updated: 180,
                              invalid: 0,
                              added: 420,
                              status: 'IMPORTADA'
                            };
                            setImportHistory([newImport, ...importHistory]);
                            setImportStep(1);
                            showToast('Importação de 420 leads concluída com sucesso!');
                            navigateTo('contact-imports-page');
                          }}
                          className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-lg text-xs shadow-sm cursor-pointer"
                        >
                          ✓ Finalizar e Processar Importação
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ======================================================== */}
              {/* 5. PÁGINA DEDICADA: CONSTRUTOR DE REGRAS DE SEGMENTAÇÃO (/segmentation/new 1:1) */}
              {/* ======================================================== */}
              {currentRoute === 'segmentation-builder' && (
                <div className="p-8 max-w-7xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  <div className="flex items-center space-x-2 text-xs text-slate-500 pb-1">
                    <button onClick={() => navigateTo('segmentacoes')} className="text-[#0077b6] hover:underline font-bold flex items-center space-x-1 cursor-pointer">
                      <span>← Voltar para Segmentações</span>
                    </button>
                    <span>/</span>
                    <span className="font-semibold text-slate-700">Nova Segmentação</span>
                  </div>

                  <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                    <div className="flex-1 max-w-xl">
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">Nome da Lista de Segmentação *</label>
                      <input
                        type="text"
                        value={newSegmentationForm.name}
                        onChange={(e) => setNewSegmentationForm({ ...newSegmentationForm, name: e.target.value })}
                        className="text-2xl font-black text-[#1F2D30] border-b border-transparent hover:border-slate-300 focus:border-[#00A4B8] bg-transparent outline-none w-full pb-0.5"
                        placeholder="Ex: Decisores Varejo Guarulhos 2026"
                      />
                    </div>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => navigateTo('segmentacoes')}
                        className="px-4 py-2 border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold rounded-lg text-xs cursor-pointer"
                      >
                        Cancelar
                      </button>
                      <button
                        onClick={() => {
                          const newSeg = {
                            id: `seg-${Date.now()}`,
                            title: newSegmentationForm.name || 'Nova Segmentação Qualificada',
                            criteria: 'Cargo contém "Diretor" AND Evento = "Qualquer"',
                            count: 1420
                          };
                          setSegmentations([newSeg, ...segmentations]);
                          showToast(`Segmentação "${newSeg.title}" criada e calculada com sucesso!`);
                          navigateTo('segmentacoes');
                        }}
                        className="px-5 py-2.5 bg-[#0080a7] hover:bg-[#006e8f] text-white font-bold rounded-lg text-xs shadow-sm cursor-pointer"
                      >
                        Salvar e calcular segmentação
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-8 space-y-6">
                      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-5">
                        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                          <h3 className="font-extrabold text-sm text-[#1F2D30]">Grupo de Condições 1</h3>
                          <span className="text-xs text-slate-400 font-semibold">Os contatos devem atender:</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                          <div className="md:col-span-4">
                            <select className="w-full p-2 border border-slate-300 rounded-lg bg-white font-semibold text-slate-700">
                              <option value="dados">1. Dados do Lead (Cargo)</option>
                              <option value="conversao">2. Conversão</option>
                              <option value="email">3. E-mail Marketing</option>
                              <option value="automacao">4. Fluxo de Automação</option>
                              <option value="paginas">5. Páginas Acessadas</option>
                              <option value="scoring">6. Lead Scoring</option>
                              <option value="vendas">7. Oportunidade e Vendas</option>
                              <option value="whatsapp">8. WhatsApp</option>
                            </select>
                          </div>
                          <div className="md:col-span-3">
                            <select className="w-full p-2 border border-slate-300 rounded-lg bg-white font-medium text-slate-700">
                              <option value="contains">contém</option>
                              <option value="equals">é exatamente</option>
                              <option value="filled">está preenchido</option>
                            </select>
                          </div>
                          <div className="md:col-span-4">
                            <input
                              type="text"
                              defaultValue="Diretor"
                              placeholder="Valor do critério"
                              className="w-full p-2 border border-slate-300 rounded-lg bg-white font-semibold text-slate-800"
                            />
                          </div>
                          <div className="md:col-span-1 text-right">
                            <button className="text-slate-400 hover:text-red-500 font-bold text-sm cursor-pointer">✕</button>
                          </div>
                        </div>

                        <div className="text-center font-extrabold text-[10px] uppercase text-[#0080a7] tracking-wider py-0.5">
                          E (AND)
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                          <div className="md:col-span-4">
                            <select className="w-full p-2 border border-slate-300 rounded-lg bg-white font-semibold text-slate-700">
                              <option value="conversao">2. Conversão</option>
                              <option value="dados">1. Dados do Lead</option>
                              <option value="email">3. E-mail Marketing</option>
                              <option value="scoring">6. Lead Scoring</option>
                            </select>
                          </div>
                          <div className="md:col-span-3">
                            <select className="w-full p-2 border border-slate-300 rounded-lg bg-white font-medium text-slate-700">
                              <option value="converted">converteu em</option>
                              <option value="not_converted">não converteu em</option>
                            </select>
                          </div>
                          <div className="md:col-span-4">
                            <select className="w-full p-2 border border-slate-300 rounded-lg bg-white font-semibold text-slate-800">
                              <option value="any">Qualquer evento ou formulário</option>
                              <option value="encontro">2° Encontro de Contadores</option>
                              <option value="telemedicina">Telemedicina e Benefícios</option>
                              <option value="nr1">Curso NR-1 Segurança</option>
                            </select>
                          </div>
                          <div className="md:col-span-1 text-right">
                            <button className="text-slate-400 hover:text-red-500 font-bold text-sm cursor-pointer">✕</button>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => showToast('Nova condição adicionada ao grupo.')}
                          className="text-xs font-bold text-[#0080a7] hover:underline flex items-center space-x-1.5 pt-2 cursor-pointer"
                        >
                          <span>+</span>
                          <span>Adicionar condição a este grupo</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => showToast('Novo grupo de condições adicionado.')}
                        className="w-full py-3 bg-white hover:bg-slate-50 border border-dashed border-slate-300 hover:border-[#00A4B8] text-slate-700 font-bold rounded-2xl text-xs transition flex items-center justify-center space-x-2 cursor-pointer"
                      >
                        <span>+</span>
                        <span>Adicionar outro grupo de condições (OU / OR)</span>
                      </button>
                    </div>

                    <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                        <h4 className="font-extrabold text-xs text-[#1F2D30]">Amostra de Leads</h4>
                        <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
                          ✓ 1.420 qualificados
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-500 leading-snug">
                        Contatos da sua base que atendem a todas as condições definidas ao lado:
                      </p>

                      <div className="space-y-2.5 pt-1">
                        {leads.slice(0, 5).map((l) => (
                          <div key={l.id} className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 text-xs flex items-center space-x-3">
                            <div className="w-8 h-8 rounded-full bg-[#0080a7] text-white flex items-center justify-center font-bold text-xs shrink-0">
                              {l.name.charAt(0)}
                            </div>
                            <div className="overflow-hidden">
                              <div className="font-bold text-slate-800 truncate">{l.name}</div>
                              <div className="text-[10px] text-slate-400 font-mono truncate">{l.email}</div>
                              <div className="text-[10px] text-slate-600 font-semibold">{l.jobTitle} • {l.company}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ======================================================== */}
              {/* 6. PÁGINA DEDICADA: NOVO CAMPO PERSONALIZADO (/campos-personalizados/novo 1:1) */}
              {/* ======================================================== */}
              {currentRoute === 'new-custom-field-page' && (
                <div className="p-8 max-w-5xl mx-auto w-full space-y-6 animate-fadeIn text-slate-800">
                  <div className="flex items-center space-x-2 text-xs text-slate-500 pb-1">
                    <button onClick={() => navigateTo('campos')} className="text-[#0077b6] hover:underline font-bold flex items-center space-x-1 cursor-pointer">
                      <span>← Voltar para Campos Personalizados</span>
                    </button>
                    <span>/</span>
                    <span className="font-semibold text-slate-700">Novo Campo</span>
                  </div>

                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <div>
                      <h1 className="text-3xl font-extrabold text-[#1F2D30] tracking-tight">Criar Campo Personalizado</h1>
                      <p className="text-xs text-slate-500 mt-1">Defina uma nova propriedade para enriquecer os formulários e cadastros de contatos.</p>
                    </div>
                  </div>

                  <div className="bg-[#F0F8FB] border-l-4 border-[#00A4B8] rounded-r-xl p-3.5 text-xs text-slate-700">
                    <strong>Atenção aos dados sensíveis (LGPD):</strong> Evite criar campos para coletar dados pessoais sensíveis (religião, opinião política, biometria ou dados de saúde) sem amparo legal explícito.
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        if (!newCustomFieldForm.name) return;
                        const createdField = {
                          id: `cf-${Date.now()}`,
                          name: newCustomFieldForm.name,
                          key: `cf_${newCustomFieldForm.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}`,
                          type: newCustomFieldForm.type === 'text' ? 'Texto' : newCustomFieldForm.type === 'select' ? 'Seleção Única' : 'Número',
                          required: newCustomFieldForm.required,
                          origin: 'Personalizado'
                        };
                        setCustomFields([...customFields, createdField]);
                        showToast(`Campo personalizado "${createdField.name}" criado com sucesso!`);
                        navigateTo('campos');
                      }} className="space-y-4 text-xs">
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Nome do Campo *</label>
                          <input
                            type="text"
                            required
                            placeholder="Ex: Região Comercial, CNPJ, Data de Posse..."
                            value={newCustomFieldForm.name}
                            onChange={(e) => setNewCustomFieldForm({ ...newCustomFieldForm, name: e.target.value })}
                            className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:border-[#00A4B8]"
                          />
                        </div>

                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Enunciado (Pergunta no Formulário)</label>
                          <input
                            type="text"
                            placeholder="Ex: Em qual região de Guarulhos sua empresa está localizada?"
                            value={newCustomFieldForm.label}
                            onChange={(e) => setNewCustomFieldForm({ ...newCustomFieldForm, label: e.target.value })}
                            className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:border-[#00A4B8]"
                          />
                        </div>

                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Tipo de Campo *</label>
                          <select
                            value={newCustomFieldForm.type}
                            onChange={(e) => setNewCustomFieldForm({ ...newCustomFieldForm, type: e.target.value })}
                            className="w-full border border-slate-300 rounded-lg p-2.5 text-xs bg-white font-semibold focus:outline-none focus:border-[#00A4B8]"
                          >
                            <option value="text">1. Campo aberto - Texto</option>
                            <option value="email">2. Campo aberto - Email</option>
                            <option value="number">3. Campo aberto - Número</option>
                            <option value="phone">4. Campo aberto - Telefone</option>
                            <option value="textarea">5. Campo aberto - Texto grande (Textarea)</option>
                            <option value="url">6. Campo aberto - URL</option>
                            <option value="select">7. Campo de seleção - Escolha única (Dropdown)</option>
                            <option value="checkbox">8. Campo de seleção - Caixa de seleção</option>
                            <option value="multiselect">9. Campo de seleção - Escolha múltipla</option>
                            <option value="terms">10. Campo de seleção - Verificação (Opt-in)</option>
                          </select>
                        </div>

                        <label className="flex items-center space-x-2 pt-1 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={newCustomFieldForm.required}
                            onChange={(e) => setNewCustomFieldForm({ ...newCustomFieldForm, required: e.target.checked })}
                            className="rounded text-[#00A4B8]"
                          />
                          <span className="font-semibold text-slate-700">Tornar este campo obrigatório em cadastros</span>
                        </label>

                        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                          <button
                            type="button"
                            onClick={() => navigateTo('campos')}
                            className="px-4 py-2 border border-slate-300 rounded-lg font-bold text-slate-600 hover:bg-slate-50 text-xs cursor-pointer"
                          >
                            Cancelar
                          </button>
                          <button
                            type="submit"
                            className="px-6 py-2 bg-[#0080a7] hover:bg-[#006e8f] text-white font-bold rounded-lg text-xs shadow-sm cursor-pointer"
                          >
                            Salvar Campo
                          </button>
                        </div>
                      </form>
                    </div>

                    <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                        <h4 className="font-extrabold text-xs text-[#1F2D30]">Pré-visualização ao Vivo</h4>
                        <span className="text-[10px] text-slate-400 font-mono">Renderização Real</span>
                      </div>

                      <p className="text-[11px] text-slate-500">
                        Veja como este campo será exibido para o contato nas Landing Pages e Formulários:
                      </p>

                      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                        <label className="block font-bold text-slate-800 text-xs">
                          {newCustomFieldForm.label || newCustomFieldForm.name || 'Nome do Campo'}
                          {newCustomFieldForm.required && <span className="text-red-500 ml-1">*</span>}
                        </label>
                        {newCustomFieldForm.type === 'select' ? (
                          <select className="w-full p-2 border border-slate-300 rounded-lg bg-white text-xs text-slate-700">
                            <option value="">Selecione uma opção...</option>
                            <option value="op1">Opção 1</option>
                            <option value="op2">Opção 2</option>
                          </select>
                        ) : newCustomFieldForm.type === 'textarea' ? (
                          <textarea rows="3" placeholder="Digite seu texto..." className="w-full p-2 border border-slate-300 rounded-lg bg-white text-xs"></textarea>
                        ) : (
                          <input type="text" placeholder="Digite sua resposta..." className="w-full p-2 border border-slate-300 rounded-lg bg-white text-xs" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
</main>
          </div>

          {/* ======================================================== */}
          {/* MODAIS FUNCIONAIS DE CADASTRO */}
          {/* ======================================================== */}

          {/* MODAL: VISUALIZAR E-MAIL ENVIADO COM ESTATÍSTICAS */}
          {previewEmailItem && (
            <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setPreviewEmailItem(null)}>
              <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden border border-slate-200 flex flex-col" onClick={(e) => e.stopPropagation()}>
                <div className="p-4 bg-[#0C3243] text-white flex items-center justify-between shrink-0">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-xs text-[#00C0DB]">✉ E-mail Marketing:</span>
                    <span className="font-bold text-xs truncate max-w-md">{previewEmailItem.name}</span>
                  </div>
                  <button onClick={() => setPreviewEmailItem(null)} className="text-white hover:text-slate-300 font-bold px-2 py-1 text-sm">✕</button>
                </div>

                <div className="p-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-400">Enviado em:</span> <strong>{previewEmailItem.date}</strong>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div>
                      <span className="text-slate-400">Leads:</span> <strong className="text-slate-800">{typeof previewEmailItem.selected === 'number' ? previewEmailItem.selected.toLocaleString('pt-BR') : previewEmailItem.selected}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400">Abertura:</span> <strong className="text-emerald-600">{previewEmailItem.openRate}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400">Cliques:</span> <strong className="text-sky-600">{previewEmailItem.clickRate}</strong>
                    </div>
                  </div>
                </div>

                <div className="p-8 overflow-y-auto max-h-[500px] flex justify-center bg-[#E5E9EC]">
                  <div className="w-full max-w-lg bg-white rounded-xl shadow-md p-6 space-y-4 text-xs text-slate-800">
                    <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                      <strong className="text-base text-[#0C3243]">Sincomércio Guarulhos</strong>
                      <span className="text-[10px] text-slate-400">FecomercioSP</span>
                    </div>

                    <h2 className="text-lg font-black text-slate-900 leading-snug">
                      {previewEmailItem.name}
                    </h2>

                    <p className="text-slate-600 leading-relaxed">
                      Prezado associado e parceiro comercial,<br /><br />
                      Informamos que as diretrizes estratégicas e convocações oficiais para o setor varejista já estão disponíveis para consulta online em nosso portal corporativo.
                    </p>

                    <div className="p-4 bg-sky-50 rounded-xl border border-sky-100 text-center space-y-2">
                      <div className="font-bold text-[#008299]">Acesse agora a circular completa</div>
                      <button className="bg-[#0080a7] text-white font-extrabold px-6 py-2 rounded-lg text-xs shadow-sm">
                        Confirmar Participação
                      </button>
                    </div>

                    <div className="text-[10px] text-slate-400 pt-4 border-t border-slate-100 text-center">
                      Você recebeu este e-mail por fazer parte do quadro sindical do Sincomércio Guarulhos.<br />
                      Para alterar suas preferências, <span className="underline cursor-pointer">clique aqui</span>.
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between text-xs shrink-0">
                  <button
                    onClick={() => {
                      const duplicated = {
                        ...previewEmailItem,
                        id: `em-copy-${Date.now()}`,
                        name: `Duplicado de ${previewEmailItem.name}`,
                        date: 'Hoje às 14:00',
                        selected: 0,
                        openRate: '0,00%',
                        clickRate: '0,00%',
                        bounceRate: '0,00%'
                      };
                      setEmailCampaigns([duplicated, ...emailCampaigns]);
                      setPreviewEmailItem(null);
                      showToast(`Campanha duplicada com sucesso!`);
                    }}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg transition"
                  >
                    Duplicar Campanha
                  </button>

                  <button
                    onClick={() => setPreviewEmailItem(null)}
                    className="px-5 py-2 bg-[#0C3243] hover:bg-slate-900 text-white font-bold rounded-lg transition"
                  >
                    Fechar Visualização
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* MODAL: PRÉ-VISUALIZAÇÃO DE TEMPLATE BEE COM ALTERNADOR DESKTOP / MOBILE */}
          {previewTemplateItem && (
            <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setPreviewTemplateItem(null)}>
              <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[92vh] overflow-hidden border border-slate-200 flex flex-col" onClick={(e) => e.stopPropagation()}>
                <div className="p-4 bg-[#0C3243] text-white flex items-center justify-between shrink-0">
                  <div className="flex items-center space-x-3">
                    <span className="font-bold text-xs text-[#00C0DB]">Template BEE:</span>
                    <strong className="text-sm">{previewTemplateItem.title}</strong>
                  </div>

                  {/* Alternador Desktop / Mobile no Modal */}
                  <div className="flex items-center bg-slate-800 p-0.5 rounded-lg border border-slate-700 text-xs font-bold">
                    <button
                      onClick={() => setPreviewDevice('desktop')}
                      className={`px-3 py-1 rounded-md transition ${previewDevice === 'desktop' ? 'bg-[#00C0DB] text-[#0C3243] font-black' : 'text-slate-300'}`}
                    >
                      💻 Desktop
                    </button>
                    <button
                      onClick={() => setPreviewDevice('mobile')}
                      className={`px-3 py-1 rounded-md transition ${previewDevice === 'mobile' ? 'bg-[#00C0DB] text-[#0C3243] font-black' : 'text-slate-300'}`}
                    >
                      📱 Mobile
                    </button>
                  </div>

                  <button onClick={() => setPreviewTemplateItem(null)} className="text-white hover:text-slate-300 font-bold px-2 py-1 text-sm">✕</button>
                </div>

                <div className="p-8 overflow-y-auto max-h-[540px] flex justify-center bg-[#E5E9EC]">
                  <div className={`transition-all duration-200 bg-white rounded-2xl shadow-lg p-6 space-y-4 text-xs ${previewDevice === 'mobile' ? 'max-w-[340px] border-4 border-slate-700' : 'max-w-xl'}`}>
                    <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
                      <strong className="text-base font-black text-[#0C3243]">logoipsum</strong>
                      <span className="text-[10px] text-slate-400">Ver no navegador</span>
                    </div>

                    <div className="space-y-2 text-center py-4">
                      <div className="font-black text-xl text-slate-900 leading-tight">
                        {previewTemplateItem.title}
                      </div>
                      <p className="text-slate-500 text-xs leading-relaxed max-w-sm mx-auto">
                        {previewTemplateItem.desc}
                      </p>

                      <div className="pt-4">
                        <button
                          style={{ backgroundColor: previewTemplateItem.color }}
                          className="text-white font-extrabold text-xs px-6 py-2.5 rounded-xl shadow-md uppercase tracking-wider"
                        >
                          Chamada para Ação
                        </button>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-slate-100 text-[10px] text-slate-400 text-center">
                      © 2026 Sincomércio Guarulhos · FecomercioSP. Todos os direitos reservados.
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between text-xs shrink-0">
                  <span className="text-slate-500">
                    Categoria: <strong>{previewTemplateItem.category}</strong>
                  </span>

                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => setPreviewTemplateItem(null)}
                      className="px-4 py-2 border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold rounded-lg transition"
                    >
                      Voltar ao Catálogo
                    </button>
                    <button
                      onClick={() => {
                        const emailName = prompt(`Nome para sua nova campanha usando o modelo "${previewTemplateItem.title}":`, `${previewTemplateItem.title} - Campanha`);
                        if (emailName) {
                          const newDr = {
                            id: `dr-${Date.now()}`,
                            name: emailName,
                            lastEdited: 'Agora'
                          };
                          setDraftEmails([newDr, ...draftEmails]);
                          setPreviewTemplateItem(null);
                          showToast(`Campanha "${emailName}" criada a partir do modelo!`);
                          navigateTo('emails-sent');
                        }
                      }}
                      className="px-5 py-2 bg-[#0080a7] hover:bg-[#006e8f] text-white font-bold rounded-lg transition shadow-sm"
                    >
                      Usar este Modelo
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MODAL: PRÉ-VISUALIZAÇÃO COMPLETA DE LANDING PAGE */}
          {modalOpen === 'lp-preview' && selectedLp && (
            <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setModalOpen(null)}>
              <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto overflow-x-hidden border border-slate-200" onClick={(e) => e.stopPropagation()}>
                <div className="p-4 bg-slate-800 text-white flex items-center justify-between sticky top-0 z-20">
                  <div className="flex items-center space-x-2 text-xs">
                    <span className="font-bold text-emerald-400">● Ao Vivo:</span>
                    <span className="font-mono text-slate-300">conteudo.sincomercioguarulhos.com.br/{selectedLp.slug}</span>
                  </div>
                  <button onClick={() => setModalOpen(null)} className="text-white hover:text-slate-300 font-bold px-2 py-1">✕ Fechar</button>
                </div>

                <div style={{ backgroundColor: selectedLp.themeColor || '#002238' }} className="p-12 text-white text-center space-y-4">
                  <span className="bg-white/20 text-white font-extrabold px-3 py-1 rounded-full text-xs uppercase tracking-wider">
                    Sincomércio Guarulhos Oficial
                  </span>
                  <h1 className="text-3xl font-extrabold">{selectedLp.title}</h1>
                  <p className="text-sm opacity-90 max-w-xl mx-auto">
                    Preencha o formulário abaixo para garantir seu credenciamento oficial.
                  </p>
                </div>

                <div className="p-8 max-w-lg mx-auto space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Nome Completo *</label>
                    <input type="text" placeholder="Seu nome" className="w-full border border-slate-300 rounded-lg p-3 text-sm" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">E-mail Corporativo *</label>
                    <input type="email" placeholder="seuemail@empresa.com.br" className="w-full border border-slate-300 rounded-lg p-3 text-sm" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Empresa / Razão Social *</label>
                    <input type="text" placeholder="Nome da empresa" className="w-full border border-slate-300 rounded-lg p-3 text-sm" />
                  </div>
                  <button
                    onClick={() => {
                      showToast("Lead convertido na Landing Page com sucesso!");
                      setModalOpen(null);
                    }}
                    style={{ backgroundColor: selectedLp.themeColor || '#0082c4' }}
                    className="w-full text-white font-extrabold text-sm py-3.5 rounded-xl shadow-md transition hover:opacity-90 cursor-pointer"
                  >
                    {selectedLp.ctaText || "Concluir Inscrição"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 1. MODAL: INSERIR LEAD */}
          {modalOpen === 'new-lead' && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
              <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <h3 className="text-lg font-extrabold text-rd-dark">+ Inserir Novo Lead</h3>
                  <button onClick={() => setModalOpen(null)} className="text-slate-400 font-bold text-lg">✕</button>
                </div>
                <form onSubmit={handleCreateLead} className="space-y-3 text-sm">
                  <div>
                    <label className="block text-xs font-bold text-rd-dark mb-1">Nome Completo *</label>
                    <input type="text" required placeholder="Ex: Rodrigo Mendonça" value={newLeadForm.name} onChange={(e) => setNewLeadForm({ ...newLeadForm, name: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-rd-dark mb-1">E-mail *</label>
                      <input type="email" required placeholder="rodrigo@empresa.com.br" value={newLeadForm.email} onChange={(e) => setNewLeadForm({ ...newLeadForm, email: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-rd-dark mb-1">Celular</label>
                      <input type="text" placeholder="+55 (11) 98765-4321" value={newLeadForm.phone} onChange={(e) => setNewLeadForm({ ...newLeadForm, phone: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-rd-dark mb-1">Empresa</label>
                      <input type="text" placeholder="Nome da empresa" value={newLeadForm.company} onChange={(e) => setNewLeadForm({ ...newLeadForm, company: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-rd-dark mb-1">Cargo</label>
                      <input type="text" placeholder="Diretor, Gerente" value={newLeadForm.jobTitle} onChange={(e) => setNewLeadForm({ ...newLeadForm, jobTitle: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan" />
                    </div>
                  </div>
                  <div className="pt-3 flex items-center justify-end space-x-3">
                    <button type="button" onClick={() => setModalOpen(null)} className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Cancelar</button>
                    <button type="submit" className="bg-sky-800 text-white font-bold px-6 py-2 rounded-lg hover:bg-sky-900 transition">Salvar Lead</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* 2. MODAL: CRIAR LANDING PAGE */}
          {modalOpen === 'new-lp' && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
              <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <h3 className="text-lg font-extrabold text-rd-dark">+ Criar Nova Landing Page</h3>
                  <button onClick={() => setModalOpen(null)} className="text-slate-400 font-bold text-lg">✕</button>
                </div>
                <form onSubmit={handleCreateLP} className="space-y-3 text-sm">
                  <div>
                    <label className="block text-xs font-bold text-rd-dark mb-1">Título da Página *</label>
                    <input type="text" required placeholder="Ex: Inscrições Workshop Tributário 2026" value={newLpForm.title} onChange={(e) => setNewLpForm({ ...newLpForm, title: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-rd-dark mb-1">Modelo de Template</label>
                    <select value={newLpForm.category} onChange={(e) => setNewLpForm({ ...newLpForm, category: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan font-semibold">
                      <option value="Geração de Leads">Geração de Leads (Alta Conversão)</option>
                      <option value="Inscrição em Eventos">Inscrição em Eventos e Cursos</option>
                      <option value="Agradecimento / Obrigado">Página de Obrigado</option>
                    </select>
                  </div>
                  <div className="pt-3 flex items-center justify-end space-x-3">
                    <button type="button" onClick={() => setModalOpen(null)} className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Cancelar</button>
                    <button type="submit" className="bg-emerald-600 text-white font-bold px-6 py-2 rounded-lg hover:bg-emerald-700 transition">Criar e Publicar</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* 3. MODAL: CRIAR FORMULÁRIO */}
          {modalOpen === 'new-form' && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
              <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <h3 className="text-lg font-extrabold text-rd-dark">+ Criar Formulário Incorporável</h3>
                  <button onClick={() => setModalOpen(null)} className="text-slate-400 font-bold text-lg">✕</button>
                </div>
                <form onSubmit={handleCreateForm} className="space-y-3 text-sm">
                  <div>
                    <label className="block text-xs font-bold text-rd-dark mb-1">Nome do Formulário *</label>
                    <input type="text" required placeholder="Ex: Formulário de Contato Rodapé" value={newFormForm.title} onChange={(e) => setNewFormForm({ ...newFormForm, title: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-rd-dark mb-1">Texto do Botão de Envio</label>
                    <input type="text" value={newFormForm.buttonText} onChange={(e) => setNewFormForm({ ...newFormForm, buttonText: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan font-semibold" />
                  </div>
                  <div className="pt-3 flex items-center justify-end space-x-3">
                    <button type="button" onClick={() => setModalOpen(null)} className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Cancelar</button>
                    <button type="submit" className="bg-sky-800 text-white font-bold px-6 py-2 rounded-lg hover:bg-sky-900 transition">Gerar Formulário</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* 4. MODAL: CRIAR SEGMENTAÇÃO */}
          {modalOpen === 'new-segment' && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
              <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <h3 className="text-lg font-extrabold text-rd-dark">+ Criar Lista de Segmentação</h3>
                  <button onClick={() => setModalOpen(null)} className="text-slate-400 font-bold text-lg">✕</button>
                </div>
                <form onSubmit={handleCreateSegment} className="space-y-3 text-sm">
                  <div>
                    <label className="block text-xs font-bold text-rd-dark mb-1">Nome da Segmentação *</label>
                    <input type="text" required placeholder="Ex: Decisores Varejo SP" value={newSegmentForm.title} onChange={(e) => setNewSegmentForm({ ...newSegmentForm, title: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-rd-dark mb-1">Tipo de Critério</label>
                    <select value={newSegmentForm.conditionType} onChange={(e) => setNewSegmentForm({ ...newSegmentForm, conditionType: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-semibold">
                      <option value="tag">Possui a Tag</option>
                      <option value="cargo">Cargo Contém</option>
                      <option value="score">Pontuação de Lead Scoring</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-rd-dark mb-1">Valor do Critério</label>
                    <input type="text" value={newSegmentForm.conditionValue} onChange={(e) => setNewSegmentForm({ ...newSegmentForm, conditionValue: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan" />
                  </div>
                  <div className="pt-3 flex items-center justify-end space-x-3">
                    <button type="button" onClick={() => setModalOpen(null)} className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Cancelar</button>
                    <button type="submit" className="bg-sky-800 text-white font-bold px-6 py-2 rounded-lg hover:bg-sky-900 transition">Salvar Lista</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* 5. MODAL: MARCAR VENDA */}
          {modalOpen === 'mark-sale' && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
              <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <h3 className="text-lg font-extrabold text-emerald-700">🛒 Marcar uma Venda</h3>
                  <button onClick={() => setModalOpen(null)} className="text-slate-400 font-bold text-lg">✕</button>
                </div>
                <div className="space-y-3 text-sm">
                  <p className="text-xs text-slate-600">
                    Ao registrar uma venda para <strong>{selectedLead.name}</strong>, o estágio será promovido a <strong>Cliente</strong> e o valor será computado no faturamento.
                  </p>
                  <div>
                    <label className="block text-xs font-bold text-rd-dark mb-1">Valor da Venda (R$)</label>
                    <input type="number" value={saleValue} onChange={(e) => setSaleValue(Number(e.target.value))} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-extrabold text-emerald-800" />
                  </div>
                  <div className="pt-3 flex items-center justify-end space-x-3">
                    <button type="button" onClick={() => setModalOpen(null)} className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Cancelar</button>
                    <button
                      type="button"
                      onClick={() => {
                        setLeads(leads.map(l => l.id === selectedLead.id ? {
                          ...l,
                          stage: 'Cliente',
                          score: 100,
                          timeline: [
                            { id: `t-${Date.now()}`, type: 'conversion', title: `Venda Registrada: R$ ${saleValue.toLocaleString('pt-BR')}`, date: 'Agora', desc: 'Promovido a Cliente com sucesso' },
                            ...l.timeline
                          ]
                        } : l));
                        setDeals([
                          { id: `deal-${Date.now()}`, lead: selectedLead.name, company: selectedLead.company, stage: 'fechamento', value: saleValue, stars: 5, status: 'won' },
                          ...deals
                        ]);
                        setModalOpen(null);
                        showToast(`🏆 Venda de R$ ${saleValue.toLocaleString('pt-BR')} registrada com sucesso!`);
                      }}
                      className="bg-emerald-600 text-white font-bold px-6 py-2 rounded-lg hover:bg-emerald-700 transition"
                    >
                      Confirmar Venda
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 6. MODAL: ADICIONAR TAG */}
          {modalOpen === 'add-tag' && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
              <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <h3 className="text-base font-extrabold text-rd-dark">Adicionar Tag ao Lead</h3>
                  <button onClick={() => setModalOpen(null)} className="text-slate-400 font-bold text-lg">✕</button>
                </div>
                <div className="space-y-3">
                  <input type="text" placeholder="Nome da tag (ex: decisor-sp)" value={newTagInput} onChange={(e) => setNewTagInput(e.target.value)} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan" />
                  <div className="flex justify-end space-x-2">
                    <button onClick={() => setModalOpen(null)} className="px-3 py-1.5 text-xs font-bold text-slate-500">Cancelar</button>
                    <button
                      onClick={() => {
                        if (newTagInput.trim()) {
                          const tag = newTagInput.trim().toLowerCase();
                          setLeads(leads.map(l => l.id === selectedLead.id ? { ...l, tags: [...l.tags, tag] } : l));
                          setNewTagInput('');
                          setModalOpen(null);
                          showToast(`Tag "${tag}" adicionada com sucesso!`);
                        }
                      }}
                      className="bg-sky-800 text-white font-bold px-4 py-1.5 rounded-lg text-xs hover:bg-sky-900"
                    >
                      Adicionar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 7. MODAL: COPILOTO IA */}
          {modalOpen === 'ai-copilot' && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
              <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div className="flex items-center space-x-2"><StarAiIcon /><h3 className="text-lg font-extrabold text-rd-dark">Copiloto com IA RD Station</h3></div>
                  <button onClick={() => setModalOpen(null)} className="text-slate-400 font-bold text-lg">✕</button>
                </div>
                <div className="space-y-3 text-sm text-slate-700">
                  <div onClick={() => { showToast('IA: Fluxo de nutrição inteligente sugerido!'); setModalOpen(null); }} className="p-3 border border-slate-200 rounded-xl hover:border-rd-cyan hover:bg-sky-50 cursor-pointer transition">
                    <div className="font-bold text-xs text-sky-800">✨ Sugerir fluxo de nutrição para Leads de Convenção</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">3 emails automáticos com intervalos inteligentes</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 8. MODAL: PRODUTOS RD */}
          {modalOpen === 'products-menu' && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setModalOpen(null)}>
              <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <h3 className="text-base font-extrabold text-rd-dark">Produtos RD Station</h3>
                  <button onClick={() => setModalOpen(null)} className="text-slate-400 font-bold text-lg">✕</button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div onClick={() => { navigateTo('dashboard'); setModalOpen(null); }} className="p-3 border border-rd-cyan bg-sky-50/50 rounded-xl cursor-pointer hover:shadow transition">
                    <div className="font-extrabold text-xs text-sky-900">RD Station Marketing</div>
                    <div className="text-[10px] text-slate-500 mt-1">Plano Pro Ativo</div>
                  </div>
                  <div onClick={() => { navigateTo('crm'); setModalOpen(null); }} className="p-3 border border-slate-200 rounded-xl cursor-pointer hover:border-rd-cyan hover:shadow transition">
                    <div className="font-extrabold text-xs text-slate-800">RD Station CRM</div>
                    <div className="text-[10px] text-slate-500 mt-1">Funil de Vendas</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 9. MODAL: NOTIFICAÇÕES */}
          {modalOpen === 'notifications' && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setModalOpen(null)}>
              <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 space-y-3" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <h3 className="text-base font-extrabold text-rd-dark">Notificações</h3>
                  <button onClick={() => setModalOpen(null)} className="text-slate-400 font-bold text-lg">✕</button>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="p-2.5 bg-sky-50 rounded-lg border border-sky-200">
                    <div className="font-bold text-sky-800">Nova conversão registrada</div>
                    <div className="text-slate-600 mt-0.5">Silas Ferreira converteu em Curso NR-1 há poucos instantes.</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 10. MODAL: IMPORTAÇÃO DE LEADS (ASSISTENTE COMPLETO) */}
          {modalOpen === 'import-leads' && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
              <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">📥</span>
                    <h3 className="text-lg font-extrabold text-rd-dark">Importação de Leads para a Base</h3>
                  </div>
                  <button onClick={() => { setModalOpen(null); setImportStep(1); }} className="text-slate-400 font-bold text-lg">✕</button>
                </div>

                {/* Stepper */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 text-xs font-bold">
                  <div className={`flex items-center space-x-2 ${importStep >= 1 ? 'text-[#1976D2]' : 'text-slate-400'}`}>
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center ${importStep >= 1 ? 'bg-[#1976D2] text-white' : 'bg-slate-200 text-slate-600'}`}>1</span>
                    <span>Arquivo .CSV / .XLSX</span>
                  </div>
                  <span className="text-slate-300">───</span>
                  <div className={`flex items-center space-x-2 ${importStep >= 2 ? 'text-[#1976D2]' : 'text-slate-400'}`}>
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center ${importStep >= 2 ? 'bg-[#1976D2] text-white' : 'bg-slate-200 text-slate-600'}`}>2</span>
                    <span>Mapear Campos</span>
                  </div>
                  <span className="text-slate-300">───</span>
                  <div className={`flex items-center space-x-2 ${importStep >= 3 ? 'text-[#1976D2]' : 'text-slate-400'}`}>
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center ${importStep >= 3 ? 'bg-[#1976D2] text-white' : 'bg-slate-200 text-slate-600'}`}>3</span>
                    <span>Tags & LGPD</span>
                  </div>
                </div>

                {/* Passo 1 */}
                {importStep === 1 && (
                  <div className="space-y-4">
                    <div className="border-2 border-dashed border-sky-300 rounded-xl p-8 text-center bg-sky-50/50 space-y-3 cursor-pointer hover:bg-sky-50 transition">
                      <div className="text-4xl text-sky-600">📁</div>
                      <div className="text-sm font-bold text-sky-900">Arraste sua planilha aqui ou clique para selecionar</div>
                      <div className="text-xs text-slate-500">Suporta arquivos .CSV, .XLSX e .XLS (até 50.000 linhas)</div>
                      <div className="inline-block bg-white border border-sky-300 text-sky-800 font-bold px-4 py-1.5 rounded-lg text-xs shadow-sm">
                        Arquivo detectado: <strong>{importSelectedFile}</strong> (150 contatos válidos)
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <a href="#" onClick={(e) => { e.preventDefault(); handleExportCSV(); }} className="text-[#1976D2] font-bold hover:underline">
                        ⬇ Baixar planilha modelo padrão do RD Station
                      </a>
                      <button onClick={() => setImportStep(2)} className="bg-[#1976D2] text-white font-bold px-5 py-2 rounded-lg hover:bg-blue-700 transition">
                        Avançar para Mapeamento →
                      </button>
                    </div>
                  </div>
                )}

                {/* Passo 2 */}
                {importStep === 2 && (
                  <div className="space-y-4">
                    <p className="text-xs text-slate-600">
                      Confirme a correspondência entre as colunas da sua planilha e os campos da sua conta do RD Station:
                    </p>
                    <div className="border border-slate-200 rounded-lg overflow-hidden max-h-60 overflow-y-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-100 font-bold text-slate-700">
                          <tr>
                            <th className="p-2.5">Coluna no Arquivo</th>
                            <th className="p-2.5">Exemplo na 1ª linha</th>
                            <th className="p-2.5">Campo no RD Station</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          <tr>
                            <td className="p-2.5 font-bold text-slate-700">Nome Completo</td>
                            <td className="p-2.5 text-slate-500">Carlos Eduardo Nogueira</td>
                            <td className="p-2.5 font-semibold text-emerald-700">✓ Nome (Identificador)</td>
                          </tr>
                          <tr>
                            <td className="p-2.5 font-bold text-slate-700">E-mail Corporativo</td>
                            <td className="p-2.5 text-slate-500">carlos.nogueira@industriasp.com.br</td>
                            <td className="p-2.5 font-semibold text-emerald-700">✓ Email (Chave Principal)</td>
                          </tr>
                          <tr>
                            <td className="p-2.5 font-bold text-slate-700">Telefone / Celular</td>
                            <td className="p-2.5 text-slate-500">+55 (11) 98111-2233</td>
                            <td className="p-2.5 font-semibold text-emerald-700">✓ Celular</td>
                          </tr>
                          <tr>
                            <td className="p-2.5 font-bold text-slate-700">Razão Social Empresa</td>
                            <td className="p-2.5 text-slate-500">Nogueira Indústria Metalúrgica</td>
                            <td className="p-2.5 font-semibold text-emerald-700">✓ Empresa</td>
                          </tr>
                          <tr>
                            <td className="p-2.5 font-bold text-slate-700">Cargo</td>
                            <td className="p-2.5 text-slate-500">Diretor Industrial</td>
                            <td className="p-2.5 font-semibold text-emerald-700">✓ Cargo</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <button onClick={() => setImportStep(1)} className="text-slate-600 font-bold hover:underline">
                        ← Voltar
                      </button>
                      <button onClick={() => setImportStep(3)} className="bg-[#1976D2] text-white font-bold px-5 py-2 rounded-lg hover:bg-blue-700 transition">
                        Avançar para Regras & Tags →
                      </button>
                    </div>
                  </div>
                )}

                {/* Passo 3 */}
                {importStep === 3 && (
                  <div className="space-y-4 text-xs">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Adicionar Tags automáticas aos Leads importados:</label>
                      <input
                        type="text"
                        value={importAutoTag}
                        onChange={(e) => setImportAutoTag(e.target.value)}
                        placeholder="Ex: importacao-novembro-2026"
                        className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:border-rd-cyan"
                      />
                    </div>
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 space-y-2">
                      <label className="flex items-start space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={importLgpdConsent}
                          onChange={(e) => setImportLgpdConsent(e.target.checked)}
                          className="mt-0.5 rounded text-sky-600"
                        />
                        <span className="text-amber-900 leading-tight">
                          <strong>Consentimento e Conformidade com a LGPD:</strong> Confirmo que possuo a base legal adequada (consentimento prévio ou legítimo interesse comprovado) para tratar os dados pessoais destes contatos conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
                        </span>
                      </label>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <button onClick={() => setImportStep(2)} className="text-slate-600 font-bold hover:underline">
                        ← Voltar
                      </button>
                      <button
                        onClick={handleExecuteImport}
                        disabled={!importLgpdConsent}
                        className={`font-bold px-6 py-2.5 rounded-lg text-white shadow transition ${importLgpdConsent ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-slate-300 cursor-not-allowed'}`}
                      >
                        ✓ Concluir Importação (150 Leads)
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 11. MODAL: EXPORTAÇÃO DE LEADS */}
          {modalOpen === 'export-leads' && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
              <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">📤</span>
                    <h3 className="text-lg font-extrabold text-rd-dark">Exportar Base de Leads</h3>
                  </div>
                  <button onClick={() => setModalOpen(null)} className="text-slate-400 font-bold text-lg">✕</button>
                </div>
                <div className="space-y-3 text-xs text-slate-700">
                  <p>Selecione o filtro dos contatos que deseja extrair para planilha:</p>
                  <div className="space-y-2 border border-slate-200 rounded-lg p-3">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input type="radio" name="exportScope" defaultChecked className="text-sky-600" />
                      <span className="font-bold">Todos os Leads da base ({leadsCount.toLocaleString('pt-BR')} contatos)</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input type="radio" name="exportScope" className="text-sky-600" />
                      <span>Apenas Leads com Perfil A ou B (Score &gt; 50)</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input type="radio" name="exportScope" className="text-sky-600" />
                      <span>Leads em Oportunidade ou Clientes</span>
                    </label>
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Formato do Arquivo:</label>
                    <div className="flex space-x-4">
                      <label className="flex items-center space-x-1.5 cursor-pointer">
                        <input type="radio" name="exportFormat" defaultChecked className="text-sky-600" />
                        <span className="font-semibold">CSV (.csv) - Padrão Universal</span>
                      </label>
                      <label className="flex items-center space-x-1.5 cursor-pointer">
                        <input type="radio" name="exportFormat" className="text-sky-600" />
                        <span className="font-semibold">Excel (.xlsx)</span>
                      </label>
                    </div>
                  </div>
                  <div className="pt-3 flex items-center justify-end space-x-3">
                    <button onClick={() => setModalOpen(null)} className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Cancelar</button>
                    <button
                      onClick={() => {
                        handleExportCSV();
                        setModalOpen(null);
                      }}
                      className="bg-[#1976D2] hover:bg-blue-700 text-white font-bold px-5 py-2 rounded-lg shadow transition"
                    >
                      ⬇ Baixar Planilha Agora
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 12. MODAL: CRIAR CAMPO PERSONALIZADO */}
          {modalOpen === 'new-custom-field' && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
              <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <h3 className="text-lg font-extrabold text-rd-dark">+ Novo Campo Personalizado</h3>
                  <button onClick={() => setModalOpen(null)} className="text-slate-400 font-bold text-lg">✕</button>
                </div>
                <form onSubmit={handleCreateCustomField} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Nome do Campo *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Segmento da Empresa, Número de Filiais"
                      value={newFieldForm.label}
                      onChange={(e) => setNewFieldForm({ ...newFieldForm, label: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Tipo de Dado *</label>
                    <select
                      value={newFieldForm.type}
                      onChange={(e) => setNewFieldForm({ ...newFieldForm, type: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-semibold focus:outline-none focus:border-rd-cyan"
                    >
                      <option value="Texto">Texto de uma linha</option>
                      <option value="Área de Texto">Área de texto (múltiplas linhas)</option>
                      <option value="Número">Número</option>
                      <option value="Seleção Única">Seleção Única (Dropdown)</option>
                      <option value="Múltipla Escolha">Múltipla Escolha (Caixas de Seleção)</option>
                      <option value="Data">Data</option>
                      <option value="Booleano (Sim/Não)">Booleano (Sim / Não)</option>
                    </select>
                  </div>
                  {(newFieldForm.type === 'Seleção Única' || newFieldForm.type === 'Múltipla Escolha') && (
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Opções (separadas por vírgula) *</label>
                      <input
                        type="text"
                        placeholder="Ex: Opção 1, Opção 2, Opção 3"
                        value={newFieldForm.options}
                        onChange={(e) => setNewFieldForm({ ...newFieldForm, options: e.target.value })}
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan"
                      />
                    </div>
                  )}
                  <div className="pt-1">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newFieldForm.isRequired}
                        onChange={(e) => setNewFieldForm({ ...newFieldForm, isRequired: e.target.checked })}
                        className="rounded text-sky-600"
                      />
                      <span className="font-bold text-slate-700">Tornar este campo obrigatório em cadastros e formulários</span>
                    </label>
                  </div>
                  <div className="pt-3 flex items-center justify-end space-x-3">
                    <button type="button" onClick={() => setModalOpen(null)} className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Cancelar</button>
                    <button type="submit" className="bg-[#1976D2] hover:bg-blue-700 text-white font-bold px-6 py-2 rounded-lg shadow transition">Salvar Campo</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* 13. MODAL: ADICIONAR GRUPO DE ATIVIDADE NO LEAD SCORING */}
          {modalOpen === 'new-scoring-group' && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
              <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <h3 className="text-lg font-extrabold text-rd-dark">+ Adicionar Grupo de Atividade</h3>
                  <button onClick={() => setModalOpen(null)} className="text-slate-400 font-bold text-lg">✕</button>
                </div>
                <form onSubmit={handleAddScoringGroup} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Nome do Grupo *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Acessos à Página de Demonstração"
                      value={newScoringGroupForm.name}
                      onChange={(e) => setNewScoringGroupForm({ ...newScoringGroupForm, name: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Pontuação Atribuída ao Lead *</label>
                    <select
                      value={newScoringGroupForm.points}
                      onChange={(e) => setNewScoringGroupForm({ ...newScoringGroupForm, points: Number(e.target.value) })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-bold focus:outline-none focus:border-rd-cyan"
                    >
                      <option value="5">5 pontos (Atividade Leve)</option>
                      <option value="10">10 pontos (Interesse Moderado)</option>
                      <option value="15">15 pontos (Engajamento Relevante)</option>
                      <option value="20">20 pontos (Alta Relevância)</option>
                      <option value="25">25 pontos (Conversão Meio de Funil)</option>
                      <option value="30">30 pontos (Pedido de Contato)</option>
                      <option value="50">50 pontos (Fundo de Funil / Intenção de Compra)</option>
                    </select>
                  </div>
                  <div className="pt-3 flex items-center justify-end space-x-3">
                    <button type="button" onClick={() => setModalOpen(null)} className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Cancelar</button>
                    <button type="submit" className="bg-[#1976D2] hover:bg-blue-700 text-white font-bold px-6 py-2 rounded-lg shadow transition">Salvar Grupo</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* 14. MODAL: EDITAR GRUPO DE ATIVIDADE */}
          {modalOpen === 'edit-scoring-group' && editingGroup && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
              <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <h3 className="text-lg font-extrabold text-rd-dark">Editar Grupo de Atividade</h3>
                  <button onClick={() => { setModalOpen(null); setEditingGroup(null); }} className="text-slate-400 font-bold text-lg">✕</button>
                </div>
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Nome do Grupo</label>
                    <input
                      type="text"
                      value={editingGroup.name}
                      onChange={(e) => setEditingGroup({ ...editingGroup, name: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Pontuação</label>
                    <select
                      value={editingGroup.points}
                      onChange={(e) => setEditingGroup({ ...editingGroup, points: Number(e.target.value) })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-bold"
                    >
                      <option value="5">5 pontos</option>
                      <option value="10">10 pontos</option>
                      <option value="15">15 pontos</option>
                      <option value="20">20 pontos</option>
                      <option value="25">25 pontos</option>
                      <option value="30">30 pontos</option>
                      <option value="50">50 pontos</option>
                    </select>
                  </div>
                  <div className="pt-3 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        setInterestGroups(interestGroups.filter(g => g.id !== editingGroup.id));
                        setModalOpen(null);
                        setEditingGroup(null);
                        showToast(`Grupo "${editingGroup.name}" removido.`);
                      }}
                      className="text-red-600 font-bold hover:underline"
                    >
                      Remover Grupo
                    </button>
                    <div className="flex space-x-2">
                      <button type="button" onClick={() => { setModalOpen(null); setEditingGroup(null); }} className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Cancelar</button>
                      <button
                        type="button"
                        onClick={() => {
                          setInterestGroups(interestGroups.map(g => g.id === editingGroup.id ? editingGroup : g));
                          setModalOpen(null);
                          setEditingGroup(null);
                          showToast(`Grupo "${editingGroup.name}" atualizado para ${editingGroup.points} pontos!`);
                        }}
                        className="bg-[#1976D2] hover:bg-blue-700 text-white font-bold px-5 py-2 rounded-lg shadow transition"
                      >
                        Salvar Alterações
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 15. MODAL: CRIAR NOVO EMAIL MARKETING (RD STATION) */}
          {modalOpen === 'new-email' && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
              <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">✉</span>
                    <h3 className="text-lg font-extrabold text-rd-dark">Criar Nova Campanha de E-mail</h3>
                  </div>
                  <button onClick={() => setModalOpen(null)} className="text-slate-400 font-bold text-lg hover:text-slate-600">✕</button>
                </div>

                <form onSubmit={handleCreateEmail} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Nome Interno da Campanha *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Assembleia Geral 2026 - Convocação Oficial"
                      value={newEmailForm.name}
                      onChange={(e) => setNewEmailForm({ ...newEmailForm, name: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Assunto do E-mail (Linha de Assunto) *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: [Importante] Convocação para Assembleia Extraordinária"
                      value={newEmailForm.subject}
                      onChange={(e) => setNewEmailForm({ ...newEmailForm, subject: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Nome do Remetente</label>
                      <input
                        type="text"
                        value={newEmailForm.fromName}
                        onChange={(e) => setNewEmailForm({ ...newEmailForm, fromName: e.target.value })}
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-rd-cyan"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">E-mail do Remetente</label>
                      <input
                        type="email"
                        value={newEmailForm.fromEmail}
                        onChange={(e) => setNewEmailForm({ ...newEmailForm, fromEmail: e.target.value })}
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-rd-cyan"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">Escolha o Modelo de Template RD Station:</label>
                    <div className="grid grid-cols-3 gap-2.5">
                      <div
                        onClick={() => setNewEmailForm({ ...newEmailForm, template: 'single_column' })}
                        className={`p-3 rounded-xl border cursor-pointer transition text-center ${newEmailForm.template === 'single_column' ? 'border-rd-cyan bg-sky-50/60 shadow-sm' : 'border-slate-200 hover:border-slate-300'}`}
                      >
                        <div className="text-xl mb-1">📰</div>
                        <div className="font-bold text-xs text-slate-800">1 Coluna Clássico</div>
                        <div className="text-[10px] text-slate-500">Corporativo Oficial</div>
                      </div>
                      <div
                        onClick={() => setNewEmailForm({ ...newEmailForm, template: 'simple_cta' })}
                        className={`p-3 rounded-xl border cursor-pointer transition text-center ${newEmailForm.template === 'simple_cta' ? 'border-rd-cyan bg-sky-50/60 shadow-sm' : 'border-slate-200 hover:border-slate-300'}`}
                      >
                        <div className="text-xl mb-1">🎯</div>
                        <div className="font-bold text-xs text-slate-800">Minimalista CTA</div>
                        <div className="text-[10px] text-slate-500">Alta Conversão</div>
                      </div>
                      <div
                        onClick={() => setNewEmailForm({ ...newEmailForm, template: 'newsletter' })}
                        className={`p-3 rounded-xl border cursor-pointer transition text-center ${newEmailForm.template === 'newsletter' ? 'border-rd-cyan bg-sky-50/60 shadow-sm' : 'border-slate-200 hover:border-slate-300'}`}
                      >
                        <div className="text-xl mb-1">📑</div>
                        <div className="font-bold text-xs text-slate-800">Newsletter Sindical</div>
                        <div className="text-[10px] text-slate-500">Múltiplos Artigos</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 border border-purple-200 rounded-xl p-3">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newEmailForm.isSmart}
                        onChange={(e) => setNewEmailForm({ ...newEmailForm, isSmart: e.target.checked })}
                        className="rounded text-purple-600 focus:ring-purple-500"
                      />
                      <span className="text-purple-900 leading-tight">
                        <strong>Envio Inteligente com Machine Learning (Ativo):</strong> Dispara individualmente para cada lead no horário com maior probabilidade histórica de abertura.
                      </span>
                    </label>
                  </div>

                  <div className="pt-2 flex items-center justify-end space-x-3 border-t border-slate-100">
                    <button type="button" onClick={() => setModalOpen(null)} className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Cancelar</button>
                    <button type="submit" className="bg-[#1976D2] hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-lg shadow transition">
                      Criar Campanha e Abrir Editor
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* 16. MODAL: CRIAR NOVO FLUXO DE AUTOMAÇÃO (RD STATION) */}
          {modalOpen === 'new-workflow' && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
              <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">⚡</span>
                    <h3 className="text-lg font-extrabold text-rd-dark">Criar Novo Fluxo de Automação</h3>
                  </div>
                  <button onClick={() => setModalOpen(null)} className="text-slate-400 font-bold text-lg hover:text-slate-600">✕</button>
                </div>

                <form onSubmit={handleCreateWorkflow} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Nome do Fluxo *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Nutrição de Leads - Convenção Coletiva 2026"
                      value={newWfForm.name}
                      onChange={(e) => setNewWfForm({ ...newWfForm, name: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">Gatilho de Entrada (Quem deve percorrer o fluxo):</label>
                    <div className="space-y-2">
                      <label className={`p-3 rounded-xl border flex items-center space-x-3 cursor-pointer transition ${newWfForm.triggerType === 'converteram_evento' ? 'border-rd-cyan bg-sky-50/60' : 'border-slate-200 hover:border-slate-300'}`}>
                        <input
                          type="radio"
                          name="wfTrigger"
                          checked={newWfForm.triggerType === 'converteram_evento'}
                          onChange={() => setNewWfForm({ ...newWfForm, triggerType: 'converteram_evento' })}
                          className="text-sky-600"
                        />
                        <div>
                          <div className="font-bold text-slate-800 text-xs">Conversão em Evento ou Formulário</div>
                          <div className="text-[11px] text-slate-500">Leads que converterem em uma Landing Page ou formulário específico</div>
                        </div>
                      </label>

                      <label className={`p-3 rounded-xl border flex items-center space-x-3 cursor-pointer transition ${newWfForm.triggerType === 'tag_adicionada' ? 'border-rd-cyan bg-sky-50/60' : 'border-slate-200 hover:border-slate-300'}`}>
                        <input
                          type="radio"
                          name="wfTrigger"
                          checked={newWfForm.triggerType === 'tag_adicionada'}
                          onChange={() => setNewWfForm({ ...newWfForm, triggerType: 'tag_adicionada' })}
                          className="text-sky-600"
                        />
                        <div>
                          <div className="font-bold text-slate-800 text-xs">Atribuição de Tag</div>
                          <div className="text-[11px] text-slate-500">Leads que receberem uma etiqueta/tag manual ou automática</div>
                        </div>
                      </label>

                      <label className={`p-3 rounded-xl border flex items-center space-x-3 cursor-pointer transition ${newWfForm.triggerType === 'em_branco' ? 'border-rd-cyan bg-sky-50/60' : 'border-slate-200 hover:border-slate-300'}`}>
                        <input
                          type="radio"
                          name="wfTrigger"
                          checked={newWfForm.triggerType === 'em_branco'}
                          onChange={() => setNewWfForm({ ...newWfForm, triggerType: 'em_branco' })}
                          className="text-sky-600"
                        />
                        <div>
                          <div className="font-bold text-slate-800 text-xs">Iniciar do Zero (Fluxo em Branco)</div>
                          <div className="text-[11px] text-slate-500">Definir todos os gatilhos e ações livremente no editor visual</div>
                        </div>
                      </label>
                    </div>
                  </div>

                  {newWfForm.triggerType !== 'em_branco' && (
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">
                        {newWfForm.triggerType === 'tag_adicionada' ? 'Nome da Tag' : 'Identificador do Evento / Formulário'} *
                      </label>
                      <input
                        type="text"
                        required
                        value={newWfForm.triggerEvent}
                        onChange={(e) => setNewWfForm({ ...newWfForm, triggerEvent: e.target.value })}
                        placeholder="Ex: inscricao-curso-nr1-2026"
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-rd-cyan font-mono"
                      />
                    </div>
                  )}

                  <div className="pt-2 flex items-center justify-end space-x-3 border-t border-slate-100">
                    <button type="button" onClick={() => setModalOpen(null)} className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Cancelar</button>
                    <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-2.5 rounded-lg shadow transition">
                      Criar e Abrir no Editor Visual →
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* 17. MODAL: CRIAR NOVA OPORTUNIDADE NO CRM */}
          {modalOpen === 'new-deal' && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
              <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">💼</span>
                    <h3 className="text-lg font-extrabold text-rd-dark">+ Nova Oportunidade no CRM</h3>
                  </div>
                  <button onClick={() => setModalOpen(null)} className="text-slate-400 font-bold text-lg hover:text-slate-600">✕</button>
                </div>

                <form onSubmit={handleCreateDeal} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Nome do Contato / Lead *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Silas Ferreira da Silva"
                      value={newDealForm.lead}
                      onChange={(e) => setNewDealForm({ ...newDealForm, lead: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Empresa</label>
                    <input
                      type="text"
                      placeholder="Ex: BMP Utilidades Domésticas S/A"
                      value={newDealForm.company}
                      onChange={(e) => setNewDealForm({ ...newDealForm, company: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-rd-cyan"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Valor da Negociação (R$)</label>
                      <input
                        type="number"
                        value={newDealForm.value}
                        onChange={(e) => setNewDealForm({ ...newDealForm, value: Number(e.target.value) })}
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-bold text-emerald-700 focus:outline-none focus:border-rd-cyan"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Estágio Inicial</label>
                      <select
                        value={newDealForm.stage}
                        onChange={(e) => setNewDealForm({ ...newDealForm, stage: e.target.value })}
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-semibold focus:outline-none focus:border-rd-cyan"
                      >
                        <option value="pesquisa">Pesquisa</option>
                        <option value="avaliacao">Avaliação</option>
                        <option value="demonstracao">Demonstração</option>
                        <option value="proposta">Proposta Comercial</option>
                        <option value="fechamento">Fechamento</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Qualificação / Probabilidade</label>
                    <div className="flex items-center space-x-2">
                      {[1, 2, 3, 4, 5].map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setNewDealForm({ ...newDealForm, stars: st })}
                          className={`text-2xl transition ${st <= newDealForm.stars ? 'text-amber-400' : 'text-slate-200 hover:text-amber-200'}`}
                        >
                          ★
                        </button>
                      ))}
                      <span className="text-xs text-slate-500 font-bold ml-2">{newDealForm.stars * 20}% de chance</span>
                    </div>
                  </div>

                  <div className="pt-3 flex items-center justify-end space-x-3 border-t border-slate-100">
                    <button type="button" onClick={() => setModalOpen(null)} className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-lg">Cancelar</button>
                    <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-2.5 rounded-lg shadow transition">
                      Criar Oportunidade
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

{/* GAVETA LATERAL: ETAPAS DO FUNIL */}
          {funnelDrawer === 'etapas' && (
            <div className="fixed inset-0 z-50 flex justify-end">
              <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-2xs transition-opacity" onClick={() => setFunnelDrawer(null)}></div>
              <div className="relative bg-white w-full max-w-md h-full shadow-2xl flex flex-col z-10 animate-fadeIn">
                <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#002238]">Etapas do Funil</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Selecione as etapas que deseja exibir no funil de marketing da dashboard.</p>
                  </div>
                  <button onClick={() => setFunnelDrawer(null)} className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700">✕</button>
                </div>

                <div className="p-6 flex-1 overflow-y-auto space-y-4">
                  <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                    <div>
                      <div className="text-sm font-bold text-[#002238]">Visitantes únicos</div>
                      <div className="text-xs text-slate-500">Métrica base de tráfego (obrigatória)</div>
                    </div>
                    <input type="checkbox" checked disabled className="w-5 h-5 accent-[#00c5ff] cursor-not-allowed" />
                  </div>

                  <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                    <div>
                      <div className="text-sm font-bold text-[#002238]">Leads</div>
                      <div className="text-xs text-slate-500">Conversões registradas (obrigatória)</div>
                    </div>
                    <input type="checkbox" checked disabled className="w-5 h-5 accent-[#00c5ff] cursor-not-allowed" />
                  </div>

                  <div className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition">
                    <div>
                      <div className="text-sm font-bold text-[#002238]">Leads Qualificados</div>
                      <div className="text-xs text-slate-500">Filtrados por Lead Scoring ou Perfil A/B</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={funnelStagesConfig.leadsQualificados}
                      onChange={(e) => setFunnelStagesConfig({ ...funnelStagesConfig, leadsQualificados: e.target.checked })}
                      className="w-5 h-5 accent-[#00c5ff] cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition">
                    <div>
                      <div className="text-sm font-bold text-[#002238]">Oportunidades</div>
                      <div className="text-xs text-slate-500">Integrado com as negociações do RD Station CRM</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={funnelStagesConfig.oportunidades}
                      onChange={(e) => setFunnelStagesConfig({ ...funnelStagesConfig, oportunidades: e.target.checked })}
                      className="w-5 h-5 accent-[#00c5ff] cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition">
                    <div>
                      <div className="text-sm font-bold text-[#002238]">Vendas</div>
                      <div className="text-xs text-slate-500">Clientes convertidos com receita faturada</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={funnelStagesConfig.vendas}
                      onChange={(e) => setFunnelStagesConfig({ ...funnelStagesConfig, vendas: e.target.checked })}
                      className="w-5 h-5 accent-[#00c5ff] cursor-pointer"
                    />
                  </div>
                </div>

                <div className="p-6 border-t border-slate-200 flex items-center justify-end space-x-3 bg-slate-50">
                  <button onClick={() => setFunnelDrawer(null)} className="px-4 py-2 border border-slate-300 text-slate-700 text-sm font-bold rounded-lg hover:bg-slate-100 transition">
                    Cancelar
                  </button>
                  <button
                    onClick={() => {
                      setFunnelDrawer(null);
                      showToast('Etapas do funil salvas com sucesso!');
                    }}
                    className="px-5 py-2 bg-[#0082c4] hover:bg-[#0073ad] text-white text-sm font-bold rounded-lg shadow transition"
                  >
                    Salvar etapas
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* GAVETA LATERAL: METAS DO FUNIL */}
          {funnelDrawer === 'metas' && (
            <div className="fixed inset-0 z-50 flex justify-end">
              <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-2xs transition-opacity" onClick={() => setFunnelDrawer(null)}></div>
              <div className="relative bg-white w-full max-w-md h-full shadow-2xl flex flex-col z-10 animate-fadeIn">
                <div className="p-6 border-b border-slate-200 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#002238]">Metas do Funil</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Defina as metas mensais para traçar a linha de objetivo no gráfico diário.</p>
                  </div>
                  <button onClick={() => setFunnelDrawer(null)} className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700">✕</button>
                </div>

                <div className="p-6 flex-1 overflow-y-auto space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Meta de Visitantes</label>
                    <input
                      type="number"
                      value={funnelGoals.visitantes}
                      onChange={(e) => setFunnelGoals({ ...funnelGoals, visitantes: Number(e.target.value) })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#00c5ff]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Meta de Leads</label>
                    <input
                      type="number"
                      value={funnelGoals.leads}
                      onChange={(e) => setFunnelGoals({ ...funnelGoals, leads: Number(e.target.value) })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#00c5ff]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Meta de Oportunidades</label>
                    <input
                      type="number"
                      value={funnelGoals.oportunidades}
                      onChange={(e) => setFunnelGoals({ ...funnelGoals, oportunidades: Number(e.target.value) })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#00c5ff]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Meta de Vendas</label>
                    <input
                      type="number"
                      value={funnelGoals.vendas}
                      onChange={(e) => setFunnelGoals({ ...funnelGoals, vendas: Number(e.target.value) })}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#00c5ff]"
                    />
                  </div>
                </div>

                <div className="p-6 border-t border-slate-200 flex items-center justify-end space-x-3 bg-slate-50">
                  <button onClick={() => setFunnelDrawer(null)} className="px-4 py-2 border border-slate-300 text-slate-700 text-sm font-bold rounded-lg hover:bg-slate-100 transition">
                    Cancelar
                  </button>
                  <button
                    onClick={() => {
                      setFunnelDrawer(null);
                      showToast('Metas do funil salvas com sucesso!');
                    }}
                    className="px-5 py-2 bg-[#0082c4] hover:bg-[#0073ad] text-white text-sm font-bold rounded-lg shadow transition"
                  >
                    Salvar metas
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* BOTÃO FLUTUANTE ROXO DE AJUDA OFICIAL */}
          <button
            onClick={() => showToast('Central de Ajuda e Suporte RD Station')}
            className="fixed bottom-6 right-6 z-40 bg-[#8e24aa] hover:bg-[#7b1fa2] text-white font-bold px-4 py-2.5 rounded-full shadow-lg flex items-center space-x-2 transition transform hover:scale-105 cursor-pointer"
          >
            <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">?</span>
            <span className="text-sm font-bold">Ajuda</span>
          </button>

          {/* 18. MODAL: MENU DA CONTA (HEADER POPOVER) */}
          {modalOpen === 'account-menu' && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-start justify-end p-4 pt-16 pr-6 animate-fadeIn" onClick={() => setModalOpen(null)}>
              <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-5 space-y-4 border border-slate-200 text-xs" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <div className="font-extrabold text-sm text-rd-dark">Sincomércio Guarulhos</div>
                    <div className="text-[11px] text-slate-400 font-mono mt-0.5">{accountName}</div>
                  </div>
                  <span className="bg-emerald-50 text-emerald-700 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-emerald-200">✓ Ativo</span>
                </div>

                <div className="bg-slate-50 rounded-xl p-3 space-y-1.5 border border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Plano Atual:</span>
                    <strong className="text-purple-700 bg-purple-50 px-2 py-0.5 rounded text-[10px]">PLANO PRO / ADVANCED</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Base Contratada:</span>
                    <strong className="text-slate-800">{leadsCount.toLocaleString('pt-BR')} Leads</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Usuário:</span>
                    <span className="text-slate-700 font-semibold truncate">contato@sincomercio...</span>
                  </div>
                </div>

                <div className="space-y-1 border-t border-slate-100 pt-2">
                  <button onClick={() => { showToast('Configurações da Conta'); setModalOpen(null); }} className="w-full text-left px-3 py-2 rounded-lg font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-between">
                    <span>⚙ Configurações da Conta</span>
                  </button>
                  <button onClick={() => { showToast('Gestão de Usuários e Acessos'); setModalOpen(null); }} className="w-full text-left px-3 py-2 rounded-lg font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-between">
                    <span>👥 Usuários e Permissões</span>
                  </button>
                  <button onClick={() => { showToast('Integrações com Webhooks e APIs'); setModalOpen(null); }} className="w-full text-left px-3 py-2 rounded-lg font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-between">
                    <span>🔗 Integrações & Webhooks</span>
                  </button>
                  <button onClick={() => { showToast('Segurança e Autenticação em 2 Etapas'); setModalOpen(null); }} className="w-full text-left px-3 py-2 rounded-lg font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-between">
                    <span>🔒 Segurança & 2FA</span>
                  </button>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <button onClick={() => { showToast('Sessão encerrada com segurança.'); setModalOpen(null); }} className="text-red-600 font-bold hover:underline">
                    Sair da Conta
                  </button>
                  <button onClick={() => setModalOpen(null)} className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded font-bold text-slate-600">
                    Fechar
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 22. MODAL: NOVA EMPRESA (/empresas/nova 1:1) */}
          {modalOpen === 'new-empresa' && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setModalOpen(null)}>
              <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-5 text-xs text-slate-700" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">🏢</span>
                    <h3 className="text-base font-extrabold text-[#1F2D30]">Cadastrar Nova Empresa</h3>
                  </div>
                  <button onClick={() => setModalOpen(null)} className="text-slate-400 hover:text-slate-600 font-bold text-lg cursor-pointer">✕</button>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newEmpresaForm.name) return;
                    const createdEmp = {
                      id: `emp-${Date.now()}`,
                      name: newEmpresaForm.name,
                      sector: newEmpresaForm.sector,
                      size: newEmpresaForm.size,
                      phone: newEmpresaForm.phone || '(11) 2400-0000',
                      website: newEmpresaForm.website || 'https://empresa.com.br',
                      leadsCount: 1,
                      address: newEmpresaForm.address || 'Guarulhos - SP'
                    };
                    setEmpresas([createdEmp, ...empresas]);
                    setNewEmpresaForm({ name: '', email: '', phone: '', website: '', sector: 'Varejo e Comércio', size: '11-25', address: '' });
                    setModalOpen(null);
                    showToast(`Empresa "${createdEmp.name}" cadastrada com sucesso!`);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Nome da Empresa *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Comercial Varejista Guarulhense Ltda"
                      value={newEmpresaForm.name}
                      onChange={(e) => setNewEmpresaForm({ ...newEmpresaForm, name: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:border-[#00A4B8]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Setor de Atuação</label>
                      <select
                        value={newEmpresaForm.sector}
                        onChange={(e) => setNewEmpresaForm({ ...newEmpresaForm, sector: e.target.value })}
                        className="w-full border border-slate-300 rounded-lg p-2.5 text-xs bg-white font-medium focus:outline-none focus:border-[#00A4B8]"
                      >
                        <option value="Varejo e Comércio">Varejo e Comércio</option>
                        <option value="Consultoria">Consultoria</option>
                        <option value="Educação">Educação</option>
                        <option value="Imóveis e Construção">Imóveis e Construção</option>
                        <option value="Indústria Geral">Indústria Geral</option>
                        <option value="Jurídico e Contábil">Jurídico e Contábil</option>
                        <option value="Saúde">Saúde</option>
                        <option value="Serviços Financeiros">Serviços Financeiros</option>
                        <option value="Serviços Sindicais">Serviços Sindicais</option>
                        <option value="Tecnologia">Tecnologia</option>
                        <option value="Transporte e Logística">Transporte e Logística</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Tamanho da Empresa</label>
                      <select
                        value={newEmpresaForm.size}
                        onChange={(e) => setNewEmpresaForm({ ...newEmpresaForm, size: e.target.value })}
                        className="w-full border border-slate-300 rounded-lg p-2.5 text-xs bg-white font-medium focus:outline-none focus:border-[#00A4B8]"
                      >
                        <option value="1-5">1-5 colaboradores</option>
                        <option value="6-10">6-10 colaboradores</option>
                        <option value="11-25">11-25 colaboradores</option>
                        <option value="26-50">26-50 colaboradores</option>
                        <option value="51-200">51-200 colaboradores</option>
                        <option value="201-1000">201-1000 colaboradores</option>
                        <option value="1000+">Mais de 1000 colaboradores</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Telefone Comercial</label>
                      <input
                        type="text"
                        placeholder="(11) 2400-0000"
                        value={newEmpresaForm.phone}
                        onChange={(e) => setNewEmpresaForm({ ...newEmpresaForm, phone: e.target.value })}
                        className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:border-[#00A4B8]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Website / Domínio</label>
                      <input
                        type="text"
                        placeholder="https://empresa.com.br"
                        value={newEmpresaForm.website}
                        onChange={(e) => setNewEmpresaForm({ ...newEmpresaForm, website: e.target.value })}
                        className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:border-[#00A4B8]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Endereço Comercial</label>
                    <input
                      type="text"
                      placeholder="Rua, Número, Bairro, Guarulhos - SP"
                      value={newEmpresaForm.address}
                      onChange={(e) => setNewEmpresaForm({ ...newEmpresaForm, address: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:border-[#00A4B8]"
                    />
                  </div>

                  <div className="flex items-center justify-end space-x-2 pt-4 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={() => setModalOpen(null)}
                      className="px-4 py-2 border border-slate-300 rounded-lg font-bold text-slate-600 hover:bg-slate-50 text-xs cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-[#0080a7] hover:bg-[#006e8f] text-white font-bold rounded-lg text-xs shadow-sm cursor-pointer"
                    >
                      Salvar Empresa
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* 20. MODAL: EDITAR GRUPO DE ATIVIDADES DE LEAD SCORING */}
          {modalOpen === 'edit-scoring-group' && editingGroup && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setModalOpen(null)}>
              <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-5 text-xs text-slate-700" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">{editingGroup.icon || '📄'}</span>
                    <h3 className="text-base font-extrabold text-[#1F2D30]">Editar Grupo de Atividades</h3>
                  </div>
                  <button onClick={() => setModalOpen(null)} className="text-slate-400 hover:text-slate-600 font-bold text-lg cursor-pointer">✕</button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Nome do Grupo *</label>
                    <input
                      type="text"
                      value={editingGroup.name}
                      onChange={(e) => setEditingGroup({ ...editingGroup, name: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:border-[#00A4B8]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Pontos Atribuídos *</label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="number"
                          min="1"
                          max="100"
                          value={editingGroup.points}
                          onChange={(e) => setEditingGroup({ ...editingGroup, points: parseInt(e.target.value) || 0 })}
                          className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-bold focus:outline-none focus:border-[#00A4B8]"
                        />
                        <span className="text-slate-500 font-bold whitespace-nowrap">pontos</span>
                      </div>
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Tipo de Atividade</label>
                      <select
                        value={editingGroup.icon === '⚓' ? 'paginas' : 'conversoes'}
                        onChange={(e) => setEditingGroup({ ...editingGroup, icon: e.target.value === 'paginas' ? '⚓' : '📄' })}
                        className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold bg-white focus:outline-none focus:border-[#00A4B8]"
                      >
                        <option value="conversoes">Conversões (Landing Pages, Formulários)</option>
                        <option value="paginas">Acesso a Páginas (URLs do Site)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2 border border-slate-200 rounded-xl p-3.5 bg-slate-50/50">
                    <div className="font-bold text-slate-800 text-xs">Critérios Associados ao Grupo</div>
                    <p className="text-[11px] text-slate-500">
                      Quando o Lead realiza qualquer uma das ações abaixo, ele recebe automaticamente +{editingGroup.points} pontos na pontuação de interesse:
                    </p>
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center justify-between p-2 bg-white rounded-lg border border-slate-200 text-xs">
                        <span className="font-medium text-slate-700">✓ Converteu em qualquer evento com tag correspondente</span>
                        <span className="text-emerald-600 font-bold text-[10px]">Ativo</span>
                      </div>
                      <div className="flex items-center justify-between p-2 bg-white rounded-lg border border-slate-200 text-xs">
                        <span className="font-medium text-slate-700">✓ Acessou página do domínio oficial</span>
                        <span className="text-emerald-600 font-bold text-[10px]">Ativo</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                  <button
                    onClick={() => {
                      if (confirm(`Deseja remover o grupo "${editingGroup.name}"?`)) {
                        setInterestGroups(interestGroups.filter(g => g.id !== editingGroup.id));
                        setModalOpen(null);
                        showToast(`Grupo "${editingGroup.name}" removido.`);
                      }
                    }}
                    className="text-red-600 hover:text-red-800 font-bold text-xs cursor-pointer"
                  >
                    Excluir Grupo
                  </button>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setModalOpen(null)}
                      className="px-4 py-2 border border-slate-300 rounded-lg font-bold text-slate-600 hover:bg-slate-50 text-xs cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={() => {
                        setInterestGroups(interestGroups.map(g => g.id === editingGroup.id ? editingGroup : g));
                        setModalOpen(null);
                        showToast(`Grupo de atividades "${editingGroup.name}" atualizado com sucesso!`);
                      }}
                      className="px-5 py-2 bg-[#008299] hover:bg-[#006e82] text-white font-bold rounded-lg text-xs shadow-sm cursor-pointer"
                    >
                      Salvar Alterações
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 21. MODAL: ADICIONAR NOVO GRUPO DE ATIVIDADES DE LEAD SCORING */}
          {modalOpen === 'new-scoring-group' && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setModalOpen(null)}>
              <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-5 text-xs text-slate-700" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">➕</span>
                    <h3 className="text-base font-extrabold text-[#1F2D30]">Adicionar Grupo de Atividades</h3>
                  </div>
                  <button onClick={() => setModalOpen(null)} className="text-slate-400 hover:text-slate-600 font-bold text-lg cursor-pointer">✕</button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Nome do Grupo *</label>
                    <input
                      type="text"
                      placeholder="Ex: Downloads de Materiais Ricos"
                      value={newScoringGroupForm.name}
                      onChange={(e) => setNewScoringGroupForm({ ...newScoringGroupForm, name: e.target.value })}
                      className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:border-[#00A4B8]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Pontos Atribuídos *</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="number"
                        min="1"
                        max="100"
                        value={newScoringGroupForm.points}
                        onChange={(e) => setNewScoringGroupForm({ ...newScoringGroupForm, points: parseInt(e.target.value) || 0 })}
                        className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-bold focus:outline-none focus:border-[#00A4B8]"
                      />
                      <span className="text-slate-500 font-bold whitespace-nowrap">pontos</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-2 pt-4 border-t border-slate-200">
                  <button
                    onClick={() => setModalOpen(null)}
                    className="px-4 py-2 border border-slate-300 rounded-lg font-bold text-slate-600 hover:bg-slate-50 text-xs cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={() => {
                      if (!newScoringGroupForm.name) return;
                      const newG = {
                        id: `ig-${Date.now()}`,
                        name: newScoringGroupForm.name,
                        points: newScoringGroupForm.points,
                        icon: '📄',
                        count: 0
                      };
                      setInterestGroups([...interestGroups, newG]);
                      setNewScoringGroupForm({ name: '', points: 20 });
                      setModalOpen(null);
                      showToast(`Grupo "${newG.name}" criado com sucesso!`);
                    }}
                    className="px-5 py-2 bg-[#008299] hover:bg-[#006e82] text-white font-bold rounded-lg text-xs shadow-sm cursor-pointer"
                  >
                    Criar Grupo
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      );
    }

    ReactDOM.createRoot(document.getElementById('root')).render(<RDStationApp />);
  