import build_lp_jsx
import re

jsx = build_lp_jsx.get_lp_jsx()

opens = jsx.count('{')
closes = jsx.count('}')
open_p = jsx.count('(')
close_p = jsx.count(')')
open_b = jsx.count('[')
close_b = jsx.count(']')

print(f"Curlys: {opens} vs {closes} (diff: {opens - closes})")
print(f"Parens: {open_p} vs {close_p} (diff: {open_p - close_p})")
print(f"Brackets: {open_b} vs {close_b} (diff: {open_b - close_b})")
