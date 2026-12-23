window.makeLesson=function(o){
 const slug=s=>s.toLowerCase().replace(/[^a-z]+/g,'_').replace(/^_|_$/g,'');
 const steps=[],words=[];
 o.groups.forEach((g,i)=>{let say=g[1]+"\n",board=[];
  g[2].forEach(([en,ar,ex,cid])=>{say+=`${en}. معناها: ${ar}.\nمثال: ${ex}\n`;board.push(["rule",`<b dir="ltr">${en}</b> = ${ar}`]);board.push(["ex",ex]);words.push({en,id:cid||slug(en),ar,use:ex})});
  say+="كرر الجمل بصوتك، وحاول تستخدم واحد منهم اليوم.";steps.push({id:"s"+(i+1),title:g[0],say,board})});
 const quiz=o.pick.map(([q,a,b,c],i)=>{const r=[a,b,c];const k=i%3;r.splice(k,0,r.shift());return{q:"شو معنى: "+q+"؟",o:r,a:k,why:q+" = "+a}});
 if(o.s0)steps.unshift({id:"s0",title:"الشرح السريع بالعربي: كل كلمات الدرس ومعانيها",say:o.s0,board:o.s0board||[]});
 window.LESSONS=window.LESSONS||{};
 window.LESSONS[o.id]={id:o.id,sec:o.sec,title:o.title,en:o.en,steps,words,quiz};
};
