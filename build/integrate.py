import os,re,sys,json
ROOT='/tmp/ec2'
def root_files():
    out=[]
    for f in os.listdir(ROOT):
        if f in ('.git','audio','build','.gitignore','sw.js'): continue
        if os.path.isfile(os.path.join(ROOT,f)): out.append(f)
    return out
def audio_files():
    a=os.path.join(ROOT,'audio')
    return ['audio/'+f for f in os.listdir(a)] if os.path.isdir(a) else []
def existing_files():
    cur=open(os.path.join(ROOT,'sw.js')).read()
    m=re.search(r'const FILES=\[(.*?)\];',cur,re.S)
    return json.loads('['+m.group(1)+']') if m else []
def write_sw(version,new=()):
    have=set(existing_files())|set(audio_files())|set(root_files())|set(new)
    missing=[f for f in new if not os.path.exists(os.path.join(ROOT,f))]
    if missing: raise SystemExit('missing files: %s'%missing[:5])
    files=sorted(have)
    s="const C='%s';\nconst FILES=[\n"%version+",\n".join(json.dumps(f) for f in files)+"\n];\n"
    cur=open(os.path.join(ROOT,'sw.js')).read()
    i=cur.index("];\n")+3
    open(os.path.join(ROOT,'sw.js'),'w').write(s+cur[i:])
    return len(files)
def register(ids):
    p=os.path.join(ROOT,'index.html'); h=open(p).read()
    last=None
    for m in re.finditer(r'<script src="(lesson\d+\.js)"></script>',h):
        last=m
    add=''.join('<script src="lesson%d.js"></script>'%i for i in ids if '<script src="lesson%d.js">'%i not in h)
    h=h[:last.end()]+add+h[last.end():]
    open(p,'w').write(h)
    return add
if __name__=='__main__':
    if sys.argv[1]=='check': print('files',len(root_files()),'audio',len(audio_files()))
    elif sys.argv[1]=='register': print('added',register([int(x) for x in sys.argv[2:]]))
    elif sys.argv[1]=='sw': print('files',write_sw(sys.argv[2],sys.argv[3:]))
