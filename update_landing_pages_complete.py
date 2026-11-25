# update_landing_pages_complete.py
import re

with open(r'C:\Datafishing\standalone_crm.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update Landing Pages initial state and add new state hooks
target_state = '''      // Landing Pages
      const [landingPages, setLandingPages] = useState(['''

# Let's inspect where target_state is located
idx = content.find(target_state)
if idx == -1:
    print("ERROR: target_state not found!")
    exit(1)

print(f"Found target_state at index {idx}")
