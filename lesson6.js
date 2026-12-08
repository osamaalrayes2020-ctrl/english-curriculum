(function(){
const G=[
 ["الدراسة والشغل","هاي تعابير بتسمعها كل يوم بالجامعة والشغل.",[
  ["hit the books","يذاكر بجد","I have an exam tomorrow, so I need to hit the books."],
  ["burn the midnight oil","يسهر للشغل أو الدراسة","She burned the midnight oil to finish her project."],
  ["go the extra mile","يبذل جهد أكتر من المطلوب","He always goes the extra mile for his students."],
  ["call it a day","ننهي الشغل لليوم","We have done enough. Let's call it a day."],
  ["on the ball","منتبه وسريع","Our new teacher is really on the ball."],
  ["get the hang of it","يتعوّد ويفهم الطريقة","It was hard at first, but now I'm getting the hang of it."]]],
 ["السهل والصعب","هاي تعابير للحديث عن السهل والصعب والمشاكل.",[
  ["a piece of cake","شي سهل جدا","The exam was a piece of cake."],
  ["bite the bullet","يتحمل شي صعب لازم يتعمل","I hate the dentist, but I'll just bite the bullet."],
  ["back to square one","نرجع من الصفر","The plan failed, so we're back to square one."],
  ["the last straw","القشة اللي قصمت ظهر البعير","He was late again. That was the last straw."],
  ["get out of hand","يطلع عن السيطرة","The party got out of hand."]]],
 ["المال والوقت","هاي مفيدة جدا بقسم الـ Speaking في IELTS.",[
  ["cost an arm and a leg","غالي جدا","Studying abroad costs an arm and a leg."],
  ["make ends meet","يدبر معيشته بالكاد","Many families struggle to make ends meet."],
  ["a drop in the ocean","قطرة في بحر، شي قليل جدا","My donation is just a drop in the ocean."],
  ["in the long run","على المدى البعيد","Learning English will help you in the long run."],
  ["at the end of the day","في النهاية، بالمحصلة","At the end of the day, it's your decision."],
  ["once in a blue moon","نادرا جدا","I eat fast food once in a blue moon."]]],
 ["التواصل","هاي تعابير للحديث مع الناس.",[
  ["break the ice","يكسر الجمود بين ناس ما بيعرفوا بعض","He told a joke to break the ice."],
  ["on the same page","متفقين وفاهمين نفس الشي","Let's make sure we are all on the same page."],
  ["spill the beans","يفشي السر","Don't spill the beans about the surprise party."],
  ["hit the nail on the head","يصيب الهدف بالضبط","You hit the nail on the head with that answer."],
  ["the ball is in your court","الدور عليك، القرار عندك","I've made my offer, now the ball is in your court."],
  ["sit on the fence","ما بياخد موقف، متردد","On this issue, he is sitting on the fence."]]],
 ["أحداث الحياة","هاي تعابير عن الفرص والمفاجآت.",[
  ["a blessing in disguise","نعمة بثوب نقمة","Losing that job was a blessing in disguise."],
  ["out of the blue","فجأة من غير توقع","She called me out of the blue."],
  ["miss the boat","تفوته الفرصة","Apply now, or you will miss the boat."],
  ["by the skin of your teeth","بالكاد، بأخر لحظة","I passed the exam by the skin of my teeth."],
  ["take it for granted","يعتبره شي مسلّم به","Don't take your health for granted."]]],
 ["الحالة والتصرف","وآخر مجموعة.",[
  ["under the weather","مش على بعضه، تعبان شوي","I'm feeling a bit under the weather today."],
  ["keep an eye on","يراقب وينتبه","Can you keep an eye on my bag?"],
  ["pull yourself together","تماسك وهدّي حالك","Calm down and pull yourself together."],
  ["jump to conclusions","يستنتج بسرعة من غير دليل","Don't jump to conclusions before you hear the story."]]]
 ,["أمثال وحِكم شائعة","هاي تعابير بتحكيها لما تعلّق على موقف.",[
  ["the best of both worlds","الاستفادة من الميزتين","Working from home gives me the best of both worlds."],
  ["better late than never","أن تأتي متأخرا أحسن من ألا تأتي","He finally apologised. Better late than never."],
  ["every cloud has a silver lining","في كل شر خير","I lost my job, but every cloud has a silver lining."],
  ["easier said than done","الكلام أسهل من الفعل","Saving money is easier said than done."],
  ["actions speak louder than words","الأفعال أبلغ من الأقوال","He promised a lot, but actions speak louder than words."],
  ["a dime a dozen","شي كتير ومش مميز","Cheap phones are a dime a dozen these days."]]],
 ["الحكي والأسرار","تعابير عن الكلام والتلميح.",[
  ["pull someone's leg","يمزح معه، يضحك عليه","Relax, I'm just pulling your leg."],
  ["let the cat out of the bag","يفشي السر بالغلط","Who let the cat out of the bag about the party?"],
  ["beat around the bush","يلف ويدور ولا يحكي مباشرة","Stop beating around the bush and tell me."],
  ["read between the lines","يفهم المقصود من غير ما انقال","If you read between the lines, he is unhappy."],
  ["your guess is as good as mine","ما بعرف، تخمينك مثل تخميني","When will he come? Your guess is as good as mine."],
  ["speak of the devil","ذكرناه فجأة وإجا","Speak of the devil! We were just talking about you."]]],
 ["الضغط والتردد","تعابير عن القرارات الصعبة.",[
  ["get cold feet","يتراجع خوفا قبل الخطوة","He got cold feet before the wedding."],
  ["throw in the towel","يستسلم","After three failed tries, she threw in the towel."],
  ["cut corners","يختصر الطريق على حساب الجودة","The company cut corners to save money."],
  ["under the gun","تحت ضغط الوقت","I'm under the gun to finish this report."],
  ["leave no stone unturned","يحاول بكل الطرق","They left no stone unturned in the search."],
  ["in hot water","في ورطة","He is in hot water with his boss."]]],
 ["الحياة اليومية","تعابير للحياة والمزاج والطقس.",[
  ["not my cup of tea","مش من ذوقي","Horror movies are not my cup of tea."],
  ["on cloud nine","سعيد جدا","She was on cloud nine after the results."],
  ["rain cats and dogs","تمطر بغزارة","It's raining cats and dogs outside."],
  ["hit the sack","يروح ينام","I'm tired, so I'm going to hit the sack."],
  ["time flies","الوقت بيمر بسرعة","Time flies when you are having fun."],
  ["break a leg","بالتوفيق (للأداء أو الاختبار)","You have the exam today? Break a leg!"]]],
 ["العلاقات","تعابير عن الناس والمواقف بينهم.",[
  ["see eye to eye","متفقين بالرأي","We don't always see eye to eye."],
  ["in the same boat","بنفس الوضع","Don't worry, we are all in the same boat."],
  ["water under the bridge","انتهى وراح، ما بنرجع له","Our old argument is water under the bridge."],
  ["add insult to injury","يزيد الطين بلة","He was late, and to add insult to injury, he forgot the gift."],
  ["cross that bridge when you come to it","نفكر فيها لما توصل لها","What if I fail? We'll cross that bridge when we come to it."],
  ["steal my thunder","يسرق الأضواء مني","Please don't steal my thunder with your news."]]],
 ["التعلم والتحدي","وآخر مجموعة، مفيدة جدا لحديثك عن التعلم.",[
  ["get out of your comfort zone","يطلع من منطقة الراحة","You must get out of your comfort zone to improve."],
  ["it's not rocket science","مش صعب ولا معقد","Just follow the steps. It's not rocket science."],
  ["jump on the bandwagon","يلحق الموضة أو الترند","Everyone jumped on the AI bandwagon."],
  ["keep your chin up","خليك قوي ومتفائل","Keep your chin up, things will get better."],
  ["learn the ropes","يتعلم أساسيات الشغل","It takes a month to learn the ropes here."],
  ["play it by ear","يتصرف حسب الموقف","I don't have a plan, I'll play it by ear."],
  ["wrap your head around","يستوعب شي صعب","I can't wrap my head around this grammar rule."]]]
];
const slug=s=>s.replace(/[^a-z]+/g,'_').replace(/^_|_$/g,'');
const steps=[],words=[];
G.forEach((g,i)=>{
 let say=g[1]+"\n",board=[];
 g[2].forEach(([en,ar,ex])=>{
  say+=`${en}. معناها: ${ar}.\nمثال: ${ex}\n`;
  board.push(["rule",`<b dir="ltr">${en}</b> = ${ar}`]);board.push(["ex",ex]);
  words.push({en,id:slug(en),ar,use:ex});
 });
 say+="كرر الجمل بصوتك، وحاول تستخدم واحد منهم اليوم.";
 steps.push({id:"s"+(i+1),title:g[0],say,board});
});
const pick=[["hit the books","يذاكر بجد","يسهر","يحجز كتاب"],["a piece of cake","شي سهل جدا","شي حلو","شي غالي"],["cost an arm and a leg","غالي جدا","يوجع","رخيص"],["break the ice","يكسر الجمود","يكسر الثلج حرفيا","يبرّد"],["out of the blue","فجأة","من البحر","حزين"],["spill the beans","يفشي السر","يطبخ","يوقع الأكل"],["break a leg","بالتوفيق","يكسر رجله","يقع"],["pull someone's leg","يمزح معه","يمسك رجله","يكسرها"]];
const quiz=pick.map(([q,a,b,c],i)=>{const o=[a,b,c];const k=i%3;const r=o.slice();r.splice(k,0,r.shift());return{q:"شو معنى: "+q+"؟",o:r,a:k,why:q+" = "+a}});
window.LESSONS=window.LESSONS||{};
window.LESSONS[6]={id:6,sec:"تعابير",title:"أشهر التعابير (idioms) للمحادثة وIELTS",en:"Idioms",steps,words,quiz};
})();
