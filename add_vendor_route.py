with open('backend/src/server.mjs', 'r', encoding='utf-8') as f:
    text = f.read()

vendor_route = """    // Servir bibliotecas vendor locais (React, ReactDOM, Babel, Tailwind)
    if (pathname.startsWith('/vendor/')) {
      const vendorFile = path.join(__dirname, '../../vendor', pathname.replace('/vendor/', ''));
      if (fs.existsSync(vendorFile)) {
        const fileBuf = fs.readFileSync(vendorFile);
        res.writeHead(200, {
          'Content-Type': 'application/javascript; charset=utf-8',
          'Content-Length': Buffer.byteLength(fileBuf),
          'Cache-Control': 'public, max-age=86400'
        });
        return res.end(fileBuf);
      }
    }
"""

target = "    // 1. Health\n    if (pathname === '/health') {"
if target in text:
    text = text.replace(target, vendor_route + "\n" + target)
    with open('backend/src/server.mjs', 'w', encoding='utf-8') as f:
        f.write(text)
    print("✓ Rota /vendor/ adicionada ao server.mjs")
else:
    print("⚠️ Target não encontrado em server.mjs")
