"""Legge archivio/citazioni-cantautori-1160.md e riscrive sito/data/quotes.json.
Uso: python3 strumenti/importa_citazioni.py"""
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
import re,json,collections
src=open(ROOT/'archivio/citazioni-cantautori-1160.md',encoding='utf-8').read().split('\n')
rows=[];author=None;cur=None
for l in src:
    if l.startswith('## '): author=l[3:].strip();continue
    m=re.match(r'(\d+)\. > (.*)',l)
    if m: cur=dict(id=int(m[1]),autore=author,v=[m[2].strip()]);rows.append(cur);continue
    if cur is None: continue
    if l.startswith('> '): cur['v'].append(l[2:].strip());continue
    m=re.match(r'\s+— \*(.+)\* \((\d{4})\) · (.+)',l)
    if m: cur.update(canzone=m[1],anno=int(m[2]),temi=[t.strip() for t in m[3].split(';')]);continue
    if l.startswith('   ') and 'canzone' in cur and 'nota' not in cur: cur['nota']=l.strip()
ty=lambda s:s.replace("'","’")
out=[dict(id=r['id'],autore=r['autore'],canzone=ty(r['canzone']),anno=r['anno'],temi=r['temi'],citazione=ty(' / '.join(r['v'])),nota=ty(r.get('nota',''))) for r in rows]
assert [r['id'] for r in out]==list(range(1,len(out)+1)); assert all(r['nota'] and r['citazione'] for r in out)
c=collections.Counter(r['autore'] for r in out); print(len(out),'citazioni,',len(c),'artisti')
print(collections.Counter(t for r in out for t in r['temi']),max(len(r['citazione']) for r in out),max(len(r['nota']) for r in out))
open(ROOT/'sito/data/quotes.json','w',encoding='utf-8').write('[\n'+',\n'.join(json.dumps(r,ensure_ascii=False) for r in out)+'\n]\n')
