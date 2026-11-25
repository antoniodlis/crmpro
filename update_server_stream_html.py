with open('backend/src/server.mjs', 'r', encoding='utf-8') as f:
    text = f.read()

old_fallback = """    // Servir a aplicação visual standalone para qualquer rota do frontend (SPA fallback)
    if (!pathname.startsWith('/api') && (!path.extname(pathname) || path.extname(pathname) === '.html')) {
      const standalonePath = path.join(__dirname, '../../standalone_crm.html');
      if (fs.existsSync(standalonePath)) {
        const fileBuf = fs.readFileSync(standalonePath);
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
          'Content-Length': Buffer.byteLength(fileBuf),
          'Cache-Control': 'no-cache, no-store, must-revalidate'
        });
        return res.end(fileBuf);
      }
    }"""

new_fallback = """    // Servir a aplicação visual standalone para qualquer rota do frontend (SPA fallback)
    if (!pathname.startsWith('/api') && (!path.extname(pathname) || path.extname(pathname) === '.html')) {
      const standalonePath = path.join(__dirname, '../../standalone_crm.html');
      if (fs.existsSync(standalonePath)) {
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-cache, no-store, must-revalidate'
        });
        const stream = fs.createReadStream(standalonePath);
        return stream.pipe(res);
      }
    }"""

if old_fallback in text:
    text = text.replace(old_fallback, new_fallback)
    with open('backend/src/server.mjs', 'w', encoding='utf-8') as f:
        f.write(text)
    print("✓ server.mjs atualizado com stream para standalone_crm.html!")
else:
    print("⚠️ Fallback não encontrado")
