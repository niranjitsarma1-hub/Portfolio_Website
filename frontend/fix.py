import glob
import os

files = glob.glob('src/components/*.jsx')
for f in files:
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    # We want to replace "\`" with "`"
    content = content.replace('\\`', '`')
    
    with open(f, 'w', encoding='utf-8') as file:
        file.write(content)
