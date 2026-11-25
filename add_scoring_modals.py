def main():
    with open('C:\\Datafishing\\standalone_crm.html', 'r', encoding='utf-8') as f:
        c = f.read()

    # Find the end of modalOpen === 'account-menu'
    idx_acc = c.find("modalOpen === 'account-menu' && (")
    if idx_acc == -1:
        print("account-menu not found!")
        return

    # Find closing of this modal
    idx_end_acc = c.find("          )}", idx_acc)
    if idx_end_acc == -1:
        print("End of account-menu modal not found!")
        return

    insert_pos = idx_end_acc + len("          )}")

    new_modals = '''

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
          )}'''

    c = c[:insert_pos] + new_modals + c[insert_pos:]
    with open('C:\\Datafishing\\standalone_crm.html', 'w', encoding='utf-8') as f:
        f.write(c)
    print("Successfully added scoring group modals!")

if __name__ == '__main__':
    main()
