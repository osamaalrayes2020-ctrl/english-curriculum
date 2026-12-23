import json,re,sys,os

def slug(s): return re.sub(r'^_|_$','',re.sub(r'[^a-z]+','_',s.lower()))

def collisions(lid):
    import glob
    def slug2(x): return re.sub(r'^_|_$','',re.sub(r'[^a-z]+','_',x.lower()))
    taken=set(open('/tmp/pre_audio.txt').read().split())
    for f in sorted(glob.glob('/tmp/ec2/build/content/l*.json')):
        o=json.load(open(f))
        if o['id']>=lid: continue
        for g in o['groups']:
            for w in g['words']:
                sl=slug2(w[0]); taken.add('w_'+sl); taken.add('w_'+sl+'_b2')
    o=json.load(open('/tmp/ec2/build/content/l%d.json'%lid))
    out=set()
    for g in o['groups']:
        for w in g['words']:
            if 'w_'+slug2(w[0]) in taken: out.add(slug2(w[0]))
    return out

def build(path):
    o=json.load(open(path))
    COLL=collisions(o['id'])
    words=[]
    for g in o['groups']:
        for w in g['words']:
            en,ar,ex=w[0],w[1],w[2]
            sl=slug(en)
            cid=sl+('_b2' if sl in COLL else '')
            words.append((en,ar,ex,cid))
    s0=o['s0_prefix']+"، ".join(f"{en} يعني {ar}" for en,ar,ex,cid in words)+". وهسه منشرحهم مجموعة مجموعة بالتفصيل مع الأمثلة."
    steps=[]
    if o.get('s0',True): steps.append(('s0','الشرح السريع بالعربي: كل كلمات الدرس ومعانيها',s0,[]))
    i=0
    for g in o['groups']:
        b=[]
        say=g['desc']+"\n"
        for w in g['words']:
            en,ar,ex=w[0],w[1],w[2]
            b.append(["rule","<b dir=\"ltr\">%s</b> = %s"%(en,ar)]); b.append(["ex",ex])
            say+="%s. معناها: %s.\nمثال: %s\n"%(en,ar,ex)
        say+="كرر الجمل بصوتك، وحاول تستخدم واحد منهم اليوم."
        i+=1
        steps.append(('s%d'%i,g['title'],say,b))
    def jstr(s): return json.dumps(s,ensure_ascii=False)
    out=[]
    out.append("makeLesson({id:%d,sec:%s,title:%s,en:%s,"%(o['id'],jstr(o['sec']),jstr(o['title']),jstr(o['en'])))
    out.append("s0:%s,"%jstr(s0))
    out.append("groups:[")
    for g in o['groups']:
        out.append(" [%s,%s,["%(jstr(g['title']),jstr(g['desc'])))
        for w in g['words']:
            sl=slug(w[0]); cid=sl+('_b2' if sl in COLL else '')
            out.append("  [%s,%s,%s,%s],"%(jstr(w[0]),jstr(w[1]),jstr(w[2]),jstr(cid)))
        out.append(" ]],")
    out.append("],")
    out.append("pick:[")
    for p in o['pick']:
        out.append("  [%s,%s,%s,%s],"%(jstr(p[0]),jstr(p[1]),jstr(p[2]),jstr(p[3])))
    out.append("]});")
    open("/tmp/ec2/lesson%d.js"%o['id'],'w').write("\n".join(out))
    clips=[]
    for sid,title,say,b in steps:
        clips.append({"file":"l%d_%s"%(o['id'],sid),"text":say})
    seen=set()
    for en,ar,ex,cid in words:
        if cid in seen: continue
        seen.add(cid)
        clips.append({"file":"w_"+cid,"text":"%s. <short pause> %s. <short pause> %s"%(en,ar,ex)})
    json.dump(clips,open("/tmp/ec2/build/clips%d.json"%o['id'],'w'),ensure_ascii=False,indent=0)
    return ("/tmp/ec2/lesson%d.js"%o['id'],len(steps),len(words),len(clips),sorted(c for _,_,_,c in words if c.endswith('_b2')))

if __name__=='__main__':
    print(build(sys.argv[1]))
