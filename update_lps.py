import re

def main():
    with open('C:\\Datafishing\\standalone_crm.html', 'r', encoding='utf-8') as f:
        c = f.read()

    # 1. Update landingPages array
    new_landing_pages = """landingPages, setLandingPages] = useState([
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
      ]);"""

    idx_lp_start = c.find('landingPages, setLandingPages] = useState([')
    idx_lp_end = c.find('// Estados de Filtro e Visualização de Landing Pages', idx_lp_start)
    if idx_lp_start != -1 and idx_lp_end != -1:
        c = c[:idx_lp_start] + new_landing_pages + '\n\n      ' + c[idx_lp_end:]
        print('Updated landingPages array!')

    # Ensure selectedLp initializes to the encounter LP (or landingPages[5])
    c = c.replace('useState(landingPages[0]);', 'useState(landingPages[5] || landingPages[0]);')

    # 2. Update currentRoute === 'lps' block
    idx_lps_start = c.find("currentRoute === 'lps' && (")
    idx_lps_end = c.find("currentRoute === 'lp-details' && selectedLp && (", idx_lps_start)
    # find closing of lps before next route
    idx_prev_end = c.rfind("</div>\n              )}", idx_lps_start, idx_lps_end)
    if idx_prev_end != -1:
        end_cut = idx_prev_end + len("</div>\n              )}")
    else:
        end_cut = idx_lps_end

    new_lps_view = """currentRoute === 'lps' && (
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
              )"""

    c = c[:idx_lps_start] + new_lps_view + '\n\n              ' + c[end_cut:]
    print('Updated lps route view!')

    with open('C:\\Datafishing\\standalone_crm.html', 'w', encoding='utf-8') as f:
        f.write(c)

if __name__ == '__main__':
    main()
