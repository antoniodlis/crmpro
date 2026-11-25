# build_complete_landing_pages.py
import re

with open(r'C:\Datafishing\standalone_crm.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Let's locate the region for landingPages state
state_start = content.find('      // Landing Pages\n      const [landingPages, setLandingPages] = useState([')
state_end = content.find('      // Formulários\n      const [formsList, setFormsList]', state_start)

print(f"State region: {state_start} to {state_end}")

# Let's locate the route region: from {currentRoute === 'lps' && (
route_lps_start = content.find("              {/* ======================================================== */}\n              {currentRoute === 'lps' && (")
# route lp-editor ends where {currentRoute === 'forms' starts
route_forms_start = content.find("              {/* ======================================================== */}\n              {currentRoute === 'forms' && (")

print(f"Routes region: {route_lps_start} to {route_forms_start}")
