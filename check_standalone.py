import re

with open('C:/Datafishing/standalone_crm.html', 'r', encoding='utf-8') as f:
    content = f.read()

scripts = re.findall(r'<script type="text/babel">(.*?)</script>', content, re.DOTALL)
print(f"Encontrados {len(scripts)} scripts Babel.")

if scripts:
    code = scripts[0]
    print(f"Tamanho do código JSX: {len(code)} caracteres, {code.count(chr(10))} linhas.")
    open_c = code.count('{')
    close_c = code.count('}')
    open_p = code.count('(')
    close_p = code.count(')')
    open_b = code.count('[')
    close_b = code.count(']')
    print(f"Chaves {{ }}: {open_c} abertas, {close_c} fechadas")
    print(f"Parênteses ( ): {open_p} abertos, {close_p} fechados")
    print(f"Colchetes [ ]: {open_b} abertos, {close_b} fechados")

    # Verifica se renderiza o ReactDOM
    if "ReactDOM.render" in code or "createRoot" in code:
        print("Montagem do React encontrada no script.")
    else:
        print("AVISO: ReactDOM mount não encontrado!")
