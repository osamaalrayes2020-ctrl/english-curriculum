import json,re,sys,os
def slug(s): return re.sub(r'^_|_$','',re.sub(r'[^a-z]+','_',s.lower()))
def build(path):
    o=json.load(open(path))
    lines=[]
    for g in o['groups']:
        for w in g['words']:
            lines.append((w[0],w[1],w[2]))
    s0=o['s0_prefix']+"، ".join(f"{en} يعني {ar}" for en,ar,ex in lines)+". وهسه منشرحهم مجموعة مجموعة بالتفصيل مع الأمثلة."
    steps=[]
    if o.get('s0',True): steps.append(('s0','الشرح السريع بالعربي: كل كلمات الدرس ومعانيها',s0,[]))
    board0=[]
    for g in o['groups']:
        b=[]
        for en,ar,ex in g['words']:
            b.append(["rule",f"<b dir=\"ltr\">{en}</b> = {ar}"]); b.append(["ex",ex])
        steps.append(('s%d'%(len(steps)),g['title'],g['desc']+"\n"+"".join(f"{en}. معناها: {ar}.\nمثال: {ex}\n" for en,ar,ex in g['words'])+"كرر الجمل بصوتك، وحاول تستخدم واحد منهم اليوم.",b))
    # js
    def jstr(s): return json.dumps(s,ensure_ascii=False)
    out=[]
    out.append("makeLesson({id:%d,sec:%s,title:%s,en:%s,"%(o['id'],jstr(o['sec']),jstr(o['title']),jstr(o['en'])))
    out.append("s0:%s,"%jstr(s0))
    out.append("groups:[")
    for g in o['groups']:
        out.append(" [%s,%s,["%(jstr(g['title']),jstr(g['desc'])))
        for en,ar,ex in g['words']:
            out.append("  [%s,%s,%s],"%(jstr(en),jstr(ar),jstr(ex)))
        out.append(" ]],")
    out.append("],")
    out.append("pick:[")
    for p in o['pick']:
        out.append("  [%s,%s,%s,%s],"%(jstr(p[0]),jstr(p[1]),jstr(p[2]),jstr(p[3])))
    out.append("]});")
    js="\n".join(out)
    fn="/tmp/ec2/lesson%d.js"%o['id']
    open(fn,'w').write(js)
    # clips
    clips=[]
    for sid,title,say,b in steps:
        clips.append({"file":"l%d_%s"%(o['id'],sid),"text":say})
    seen=set()
    for en,ar,ex in lines:
        sl=slug(en)
        if sl in seen: continue
        seen.add(sl)
        clips.append({"file":"w_"+sl,"text":f"{en}. <short pause> {ar}. <short pause> {ex}"})
    cf="/tmp/ec2/build/clips%d.json"%o['id']
    json.dump(clips,open(cf,'w'),ensure_ascii=False,indent=0)
    return fn,cf,len(steps),len(lines),len(clips),s0
if __name__=='__main__':
    print(build(sys.argv[1]))
