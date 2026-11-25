with open('standalone_crm.html', 'r', encoding='utf-8') as f:
    text = f.read()

old_scripts = """  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- React & ReactDOM CDN -->
  <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <!-- Babel Standalone para JSX -->
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>"""

new_scripts = """  <!-- Tailwind CSS (Local + Fallback CDN) -->
  <script src="/vendor/tailwind.js" onerror="this.onerror=null;this.src='https://cdn.tailwindcss.com'"></script>
  <!-- React & ReactDOM (Local + Fallback CDN) -->
  <script src="/vendor/react.production.min.js" onerror="this.onerror=null;this.src='https://unpkg.com/react@18/umd/react.production.min.js'"></script>
  <script src="/vendor/react-dom.production.min.js" onerror="this.onerror=null;this.src='https://unpkg.com/react-dom@18/umd/react-dom.production.min.js'"></script>
  <!-- Babel Standalone para JSX (Local + Fallback CDN) -->
  <script src="/vendor/babel.min.js" onerror="this.onerror=null;this.src='https://unpkg.com/@babel/standalone/babel.min.js'"></script>"""

if old_scripts in text:
    text = text.replace(old_scripts, new_scripts)
    with open('standalone_crm.html', 'w', encoding='utf-8') as f:
        f.write(text)
    print("✓ standalone_crm.html atualizado com scripts locais!")
else:
    print("⚠️ Scripts não encontrados exatamente")
