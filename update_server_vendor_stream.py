with open('backend/src/server.mjs', 'r', encoding='utf-8') as f:
    text = f.read()

old_vendor = """    // Servir bibliotecas vendor locais (React, ReactDOM, Babel, Tailwind)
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
    }"""

new_vendor = """    // Servir bibliotecas vendor locais (React, ReactDOM, Babel, Tailwind)
    if (pathname.startsWith('/vendor/')) {
      const vendorFile = path.join(__dirname, '../../vendor', pathname.replace('/vendor/', ''));
      if (fs.existsSync(vendorFile)) {
        res.writeHead(200, {
          'Content-Type': 'application/javascript; charset=utf-8',
          'Cache-Control': 'public, max-age=86400'
        });
        const stream = fs.createReadStream(vendorFile);
        return stream.pipe(res);
      }
    }"""

if old_vendor in text:
    text = text.replace(old_vendor, new_vendor)
    with open('backend/src/server.mjs', 'w', encoding='utf-8') as f:
        f.write(text)
    print("✓ Stream pipe aplicado a /vendor/ em server.mjs")
else:
    print("⚠️ Vendor block não encontrado exatamente")
