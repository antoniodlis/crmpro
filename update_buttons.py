with open('C:\\Datafishing\\standalone_crm.html', 'r', encoding='utf-8') as f:
    c = f.read()

# 1. Update Inserir Lead button
c = c.replace("onClick={() => setModalOpen('new-lead')}", "onClick={() => navigateTo('new-lead-page')}")

# 2. Update Criar Segmentação button
c = c.replace("onClick={() => setModalOpen('new-segment')}", "onClick={() => navigateTo('segmentation-builder')}")

# 3. Update Criar Campo button
c = c.replace("onClick={() => setModalOpen('new-custom-field')}", "onClick={() => navigateTo('new-custom-field-page')}")

with open('C:\\Datafishing\\standalone_crm.html', 'w', encoding='utf-8') as f:
    f.write(c)

print("Updated button navigation targets successfully!")
