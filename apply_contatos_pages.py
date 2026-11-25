import re

def main():
    with open('C:\\Datafishing\\standalone_crm.html', 'r', encoding='utf-8') as f:
        c = f.read()

    # 1. State variables for new pages
    new_page_states = """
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
"""
    idx_state_anchor = c.find("const [leadsTab, setLeadsTab] = useState('leads');")
    if idx_state_anchor != -1:
        c = c[:idx_state_anchor] + new_page_states + "\n      " + c[idx_state_anchor:]
        print("Added new page states!")

    # 2. Append the 6 dedicated views before </main>
    idx_main = c.find("</main>")
    if idx_main == -1:
        print("Could not find </main>!")
        return

    views_markup = """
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
"""

    c = c[:idx_main] + views_markup + c[idx_main:]
    print("Appended all 6 dedicated views!")

    with open('C:\\Datafishing\\standalone_crm.html', 'w', encoding='utf-8') as f:
        f.write(c)
    print("Finished writing standalone_crm.html!")

if __name__ == '__main__':
    main()
