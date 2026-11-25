with open(r'C:\Datafishing\standalone_crm.html', 'r', encoding='utf-8') as f:
    content = f.read()

target = '''                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Texto da Chamada de Ação (Botão CTA)</label>
                        <input
                          type="text"
                          defaultValue={selectedLp.ctaText || "Quero Participar Gratuitamente"}
                          onChange={(e) => setSelectedLp({ ...selectedLp, ctaText: e.target.value })}
                          className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:border-[#00c5ff]"
                        />
                      </div>'''

replacement = '''                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Texto da Chamada de Ação (Botão CTA)</label>
                        <input
                          type="text"
                          value={selectedLp.ctaText || ''}
                          onChange={(e) => setSelectedLp({ ...selectedLp, ctaText: e.target.value })}
                          className="w-full border border-slate-300 rounded-lg p-2.5 text-xs font-semibold focus:outline-none focus:border-[#00c5ff]"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-700 mb-1.5">Cor do Cabeçalho e Botão</label>
                        <div className="flex items-center space-x-2.5">
                          {[
                            { name: 'Azul Marinho RD', color: '#002238' },
                            { name: 'Azul Céu RD', color: '#0082c4' },
                            { name: 'Verde Esmeralda', color: '#059669' },
                            { name: 'Roxo Royal', color: '#7c3aed' },
                            { name: 'Laranja Vibrante', color: '#ea580c' },
                          ].map((col) => (
                            <button
                              key={col.color}
                              type="button"
                              onClick={() => setSelectedLp({ ...selectedLp, themeColor: col.color })}
                              className={`w-7 h-7 rounded-full border-2 transition cursor-pointer ${
                                (selectedLp.themeColor || '#002238') === col.color ? 'border-slate-900 scale-110 shadow-xs' : 'border-transparent hover:scale-105'
                              }`}
                              style={{ backgroundColor: col.color }}
                              title={col.name}
                            />
                          ))}
                        </div>
                      </div>'''

if target in content:
    content = content.replace(target, replacement, 1)
    with open(r'C:\Datafishing\standalone_crm.html', 'w', encoding='utf-8') as f:
        f.write(content)
    print('SUCCESS: Updated CTA text input and added color picker!')
else:
    print('ERROR: Target not found!')
