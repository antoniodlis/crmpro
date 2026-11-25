# merge_full_lp_editor.py
import create_full_lp_editor
import re

with open(r'C:\Datafishing\standalone_crm.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Insert function LPEditor right before function RDStationApp()
app_decl = '    function RDStationApp() {'
editor_code = create_full_lp_editor.get_lp_editor_component() + '\n\n'

if app_decl not in content:
    print("Error: function RDStationApp() not found!")
    exit(1)

content = content.replace(app_decl, editor_code + app_decl, 1)
print("SUCCESS: LPEditor function inserted before RDStationApp!")

# 2. Add root-level return in RDStationApp
target_return = '''      const selectedLead = leads.find(l => l.id === selectedLeadId) || leads[0];

      return ('''

root_editor_return = '''      const selectedLead = leads.find(l => l.id === selectedLeadId) || leads[0];

      if (currentRoute === 'lp-editor') {
        const lpItem = selectedLp || landingPages[0];
        return (
          <LPEditor
            lpItem={lpItem}
            onBack={() => navigateTo('lps')}
            onSave={(updated) => {
              setLandingPages(landingPages.map(lp => lp.id === updated.id ? updated : lp));
              setSelectedLp(updated);
              showToast(`Landing Page "${updated.title}" salva com sucesso!`);
            }}
            onAdvance={(updated) => {
              setLandingPages(landingPages.map(lp => lp.id === updated.id ? { ...updated, status: 'Publicada' } : lp));
              showToast(`Landing Page "${updated.title}" salva e publicada com sucesso!`);
              setTimeout(() => navigateTo('lps'), 400);
            }}
            onPreview={() => setModalOpen('lp-preview')}
            showToast={showToast}
          />
        );
      }

      return ('''

if target_return in content:
    content = content.replace(target_return, root_editor_return, 1)
    print("SUCCESS: Root-level return for lp-editor added to RDStationApp!")
else:
    print("Error: target_return not found!")
    exit(1)

# 3. In <main>, remove the old nested lp-editor block
nested_editor_start = "              {/* ======================================================== */}\n              {currentRoute === 'lp-editor' &&"
nested_editor_end = "              {/* ======================================================== */}\n              {currentRoute === 'forms' && ("

idx_start = content.find(nested_editor_start)
idx_end = content.find(nested_editor_end, idx_start)

if idx_start != -1 and idx_end != -1:
    content = content[:idx_start] + content[idx_end:]
    print("SUCCESS: Old nested lp-editor block removed from <main>!")
else:
    print(f"Warning: nested_editor markers not found: {idx_start}, {idx_end}")

with open(r'C:\Datafishing\standalone_crm.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated C:\\Datafishing\\standalone_crm.html successfully!")
