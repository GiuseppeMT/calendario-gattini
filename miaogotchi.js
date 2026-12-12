function miaogotchiModel(){
  const missions=[
    {day:12,title:"Una nuova famiglia",story:"Oggi nasce il tuo piccolo Miaogotchi. Fagli sentire che è a casa.",goals:{feed:1,cuddle:1,play:1},gift:"bow",giftName:"Fiocco di velluto"},
    {day:13,title:"Colazione da gattini",story:"Un buon risveglio comincia con un pancino pieno.",goals:{feed:2,clean:1,cuddle:1},gift:"scarf",giftName:"Sciarpa rossa"},
    {day:14,title:"Il pescatore di stelle",story:"Il laghetto è pieno di pesciolini. È tempo di giocare!",goals:{play:2,feed:1,cuddle:1},gift:"fish",giftName:"Pesciolino d'oro"},
    {day:15,title:"Un pomeriggio di coccole",story:"Fuori fa freddo, ma qui dentro si sta benissimo.",goals:{cuddle:2,nap:1,clean:1},gift:"flower",giftName:"Fiorellino"},
    {day:16,title:"Piccolo esploratore",story:"Un'altra avventura per il tuo gattino coraggioso.",goals:{play:2,nap:1,feed:1},gift:"hat",giftName:"Cappello da esploratore"},
    {day:17,title:"Giorno di bellezza",story:"Spazzola il pelo e prepara il piccolo miao per la festa.",goals:{clean:2,cuddle:1,feed:1},gift:"ribbon",giftName:"Nastro di seta"},
    {day:18,title:"Sogni di zucchero",story:"Un pisolino, una storia e qualche coccola prima di dormire.",goals:{nap:2,cuddle:1,play:1},gift:"moon",giftName:"Lunetta"},
    {day:19,title:"La memoria dei gattini",story:"Allenate la memoria insieme: ogni ricordo è prezioso.",goals:{memory:1,play:1,cuddle:1},gift:"glasses",giftName:"Occhialini"},
    {day:20,title:"Preparativi di Natale",story:"La casetta comincia a profumare di biscotti e cannella.",goals:{feed:2,clean:1,play:1},gift:"bell",giftName:"Campanellino"},
    {day:21,title:"La notte più lunga",story:"Una stella illumina la casetta del piccolo miao.",goals:{nap:1,cuddle:2,memory:1},gift:"star",giftName:"Stella d'inverno"},
    {day:22,title:"Il grande gioco",story:"Una doppia sfida prima della vigilia.",goals:{play:2,memory:1,feed:1},gift:"crown",giftName:"Coroncina"},
    {day:23,title:"Quasi Natale",story:"Manca pochissimo: prepariamo il gattino per domani!",goals:{clean:1,feed:1,nap:1,cuddle:2},gift:"santa",giftName:"Cappellino di Natale"},
    {day:24,title:"Il nostro piccolo Natale",story:"Tutte le coccole, le avventure e le giornate insieme ci hanno portati qui.",goals:{feed:1,cuddle:1,clean:1,nap:1,play:1},gift:"christmas",giftName:"Cuore di Natale"}
  ];
  const actions={feed:{name:"Pappa",icon:"🐟",stat:"food",gain:22,xp:3,coins:1,msg:"Miao! Che bontà."},cuddle:{name:"Coccole",icon:"♡",stat:"joy",gain:20,xp:3,coins:1,msg:"Prrrr… ancora un pochino!"},clean:{name:"Spazzola",icon:"✦",stat:"clean",gain:28,xp:3,coins:1,msg:"Che bel pelo morbido!"},nap:{name:"Pisolino",icon:"☾",stat:"energy",gain:28,xp:3,coins:1,msg:"Zzz… sogni di pesciolini."},play:{name:"Pesca",icon:"🐠",stat:"joy",gain:24,xp:8,coins:5,msg:"Che pescata, miao!"},memory:{name:"Memory",icon:"▦",stat:"joy",gain:24,xp:8,coins:5,msg:"Che memoria da gattino!"}};
  const shop=[{id:"rug",name:"Tappeto a cuori",cost:18,desc:"Un angolino morbidissimo."},{id:"plant",name:"Pianta della fortuna",cost:22,desc:"Una fogliolina per la casetta."},{id:"lamp",name:"Lampada di stelle",cost:26,desc:"Un piccolo cielo in casa."},{id:"pillow",name:"Cuscino nuvola",cost:30,desc:"Per i sogni più dolci."}];
  const clamp=(n,min=0,max=100)=>Math.min(max,Math.max(min,n));
  function dateInfo(now=Date.now()){
    const p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Rome",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",hourCycle:"h23"}).formatToParts(new Date(now)).map(x=>[x.type,Number(x.value)]));
    const day=p.year>2026?24:p.year<2026||p.month<12?11:Math.min(24,p.day);
    return {day,hour:p.hour,key:[p.year,p.month,p.day].join("-")};
  }
  function fresh(now=Date.now()){return {v:1,name:"Miao",stats:{food:76,joy:80,energy:83,clean:85},xp:0,coins:8,last:now,counts:{},claimed:[],owned:[],equipped:"",room:[],bestFish:0,bestMemory:0,visits:[],actions:0};}
  function normalize(raw,now=Date.now()){
    if(!raw||raw.v!==1)return fresh(now);
    const s={...fresh(now),...raw};s.name=String(s.name||"Miao").slice(0,20);
    s.stats={...fresh(now).stats,...s.stats};
    for(const k of Object.keys(s.stats))s.stats[k]=clamp(Number(s.stats[k])||0);
    for(const k of ["xp","coins","bestFish","bestMemory","actions"])s[k]=Math.max(0,Math.floor(Number(s[k])||0));
    for(const k of ["claimed","owned","room","visits"])s[k]=Array.isArray(s[k])?[...new Set(s[k])]:[];
    s.claimed=s.claimed.filter(d=>missions.some(m=>m.day===d));
    s.owned=s.owned.filter(id=>missions.some(m=>m.gift===id)||shop.some(x=>x.id===id));
    s.room=s.room.filter(id=>s.owned.includes(id)&&shop.some(x=>x.id===id));
    if(!s.owned.includes(s.equipped))s.equipped="";
    s.counts=s.counts&&typeof s.counts==="object"?s.counts:{};
    s.last=Number.isFinite(s.last)?s.last:now;return s;
  }
  function tick(s,now=Date.now()){
    const hours=Math.min(48,Math.max(0,(now-s.last)/3600000));
    if(hours<=0)return s;
    const rates={food:2.1,joy:1.5,energy:.7,clean:1.1};
    for(const k in rates)s.stats[k]=Math.max(25,s.stats[k]-hours*rates[k]);
    s.last=now;return s;
  }
  function mission(day){return missions.find(m=>m.day===day);}
  function progress(s,day){const m=mission(day);if(!m)return {done:0,total:0,complete:false};const c=s.counts[day]||{};let done=0,total=0;for(const k in m.goals){total+=m.goals[k];done+=Math.min(m.goals[k],Number(c[k])||0);}return {done,total,complete:done===total};}
  function available(day,maxDay){return Number.isInteger(day)&&day>=12&&day<=Math.min(24,maxDay);}
  function care(s,k,day,maxDay,now=Date.now(),score=0){
    if(!actions[k]||!available(day,maxDay))return false;
    if(k==="play"&&score<6||k==="memory"&&score<4)return false;
    tick(s,now);
    const a=actions[k];s.stats[a.stat]=clamp(s.stats[a.stat]+a.gain);
    if(k==="feed")s.stats.joy=clamp(s.stats.joy+4);
    if(k==="cuddle")s.stats.energy=clamp(s.stats.energy+3);
    if(k==="nap")s.stats.joy=clamp(s.stats.joy+3);
    if(k==="play"||k==="memory")s.stats.energy=Math.max(25,s.stats.energy-5);
    s.xp+=a.xp;s.coins+=a.coins;s.actions++;
    const c=s.counts[day]||(s.counts[day]={});c[k]=(Number(c[k])||0)+1;
    if(k==="play")s.bestFish=Math.max(s.bestFish,score);
    if(k==="memory")s.bestMemory=Math.max(s.bestMemory,score);
    const key=dateInfo(now).key;if(!s.visits.includes(key))s.visits.push(key);
    return true;
  }
  function claim(s,day,maxDay){
    if(!available(day,maxDay)||s.claimed.includes(day)||!progress(s,day).complete)return false;
    const m=mission(day);s.claimed.push(day);if(!s.owned.includes(m.gift))s.owned.push(m.gift);s.equipped=m.gift;s.xp+=20;s.coins+=10;return true;
  }
  function buy(s,id){const x=shop.find(x=>x.id===id);if(!x||s.owned.includes(id)||s.coins<x.cost)return false;s.coins-=x.cost;s.owned.push(id);s.room.push(id);return true;}
  function equip(s,id){if(id===""||s.owned.includes(id)&&missions.some(m=>m.gift===id)){s.equipped=id;return true;}return false;}
  function roomToggle(s,id){if(!s.owned.includes(id)||!shop.some(x=>x.id===id))return false;s.room=s.room.includes(id)?s.room.filter(x=>x!==id):[...s.room,id];return true;}
  function level(s){return 1+Math.floor(s.claimed.length/2)+Math.floor(Math.min(80,s.xp-s.claimed.length*20)/40);}
  return {missions,actions,shop,dateInfo,fresh,normalize,tick,mission,progress,available,care,claim,buy,equip,roomToggle,level};
}

function runMiaogotchi(){
  "use strict";
  const M=miaogotchiModel();
  const params=new URLSearchParams(location.search),preview=params.get("preview")==="1",embedded=params.get("embed")==="1";
  const key="miaogotchi-2026-v1-"+(preview?"preview":"real");
  const $=id=>document.getElementById(id);
  const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;};
  let persistent=true,state;
  try{state=M.normalize(JSON.parse(localStorage.getItem(key)||"null"));}catch(e){state=M.fresh();persistent=false;}
  function save(){try{localStorage.setItem(key,JSON.stringify(state));persistent=true;}catch(e){persistent=false;}$("saveStatus").textContent=persistent?"Progressi salvati su questo dispositivo.":"Salvataggio non disponibile in questo browser.";}
  const today=()=>M.dateInfo();
  const maxDay=()=>preview?24:today().day;
  let selected=Math.max(12,today().day),tab="home",reaction="",reactionTimer=0,activeGame=null;
  if(!M.available(selected,maxDay()))selected=12;
  if(preview)$("previewTag").hidden=false;
  if(embedded)$("returnLink").hidden=true;
  const symbols={bow:"🎀",scarf:"🧣",fish:"🐟",flower:"🌸",hat:"🧢",ribbon:"🎗️",moon:"☾",glasses:"👓",bell:"🔔",star:"★",crown:"♛",santa:"🎅",christmas:"♥",rug:"▧",plant:"🪴",lamp:"✦",pillow:"☁"};
  const labels={food:"Pancino",joy:"Felicità",energy:"Energia",clean:"Pulizia"};
  function feedback(msg,kind="cuddle"){
    reaction=kind;$("bubble").textContent=msg;$("petScene").dataset.reaction=kind;
    clearTimeout(reactionTimer);reactionTimer=setTimeout(()=>{reaction="";$("petScene").dataset.reaction="";renderPet();},2200);
  }
  function renderPet(){
    const scene=$("petScene"),info=today(),night=info.hour>=19||info.hour<7;
    scene.dataset.night=String(night);scene.dataset.accessory=state.equipped;
    const mood=Object.values(state.stats).reduce((a,b)=>a+b,0)/4;
    if(!reaction){$("bubble").textContent=mood>=85?"Prrrr… sono felice!":state.stats.food<45?"Un pesciolino, miao?":state.stats.energy<45?"Un pisolino sarebbe perfetto.":state.stats.clean<45?"Mi spazzoli il pelo?":state.stats.joy<45?"Giochiamo insieme?":night?"Buonasera, gattina ♡":"Miao! Che bello vederti ♡";}
    $("petName").textContent=state.name;if(document.activeElement!==$("nameInput"))$("nameInput").value=state.name;
    $("petLevel").textContent="LV. "+M.level(state);$("coins").textContent=state.coins;
    $("wearable").textContent=symbols[state.equipped]||"";
    $("wearable").hidden=!state.equipped;
    for(const item of M.shop)$("decor-"+item.id).hidden=!state.room.includes(item.id);
    for(const k of Object.keys(labels)){
      const n=Math.round(state.stats[k]);$("bar-"+k).style.width=n+"%";$("val-"+k).textContent=n+"%";$("bar-"+k).parentNode.setAttribute("aria-valuenow",String(n));$("bar-"+k).parentNode.dataset.low=String(n<45);
    }
    $("bond").textContent=state.claimed.length+" / 13";$("bondFill").style.width=(state.claimed.length/13*100)+"%";
    $("petAge").textContent=state.claimed.length>=13?"Legame leggendario":state.claimed.length>=9?"Amici inseparabili":state.claimed.length>=5?"Compagni di avventure":state.claimed.length>=2?"Il legame cresce":"Un piccolo nuovo amico";
  }
  function renderMission(){
    const m=M.mission(selected),p=M.progress(state,selected),unlocked=M.available(selected,maxDay());
    $("missionDate").textContent=selected+" DICEMBRE · "+(state.claimed.includes(selected)?"COMPLETATA":"MISSIONE "+String(selected-11).padStart(2,"0"));
    $("missionTitle").textContent=m.title;$("missionStory").textContent=m.story;
    $("missionGift").textContent=(symbols[m.gift]||"✦")+" "+m.giftName;
    $("missionProgress").textContent=p.done+" / "+p.total;$("missionFill").style.width=(p.total?p.done/p.total*100:0)+"%";
    const list=$("goals");list.replaceChildren();
    for(const k of Object.keys(m.goals)){
      const total=m.goals[k],n=Math.min(total,Number(state.counts[selected]?.[k])||0),r=el("div","goal"+(n>=total?" complete":""));
      r.append(el("span","goal-mark",n>=total?"✓":M.actions[k].icon),el("span","goal-name",M.actions[k].name),el("span","goal-count",n+" / "+total));list.append(r);
    }
    const b=$("claim");b.disabled=!unlocked||!p.complete||state.claimed.includes(selected);
    b.textContent=state.claimed.includes(selected)?"Regalo ricevuto ✓":p.complete?"Apri il regalo 🎁":"Completa le attività per aprirlo";
    $("missionHint").textContent=preview?"Modalità test: puoi provare tutte le giornate.":"Puoi recuperare le missioni passate, senza perdere i tuoi progressi.";
    $("christmasFinal").hidden=!state.claimed.includes(24);
    $("allFinal").hidden=state.claimed.length!==13;
  }
  function renderJournal(){
    const grid=$("dayGrid");grid.replaceChildren();
    for(const m of M.missions){
      const b=el("button","day-tile"+(state.claimed.includes(m.day)?" done":"")+(selected===m.day?" chosen":""));
      b.type="button";b.disabled=!M.available(m.day,maxDay());b.setAttribute("aria-label",m.day+" dicembre, "+m.title+(b.disabled?", bloccato":state.claimed.includes(m.day)?", completata":""));
      b.append(el("strong","",String(m.day)),el("span","",b.disabled?"🔒":state.claimed.includes(m.day)?"✓":symbols[m.gift]||"✦"));
      b.addEventListener("click",()=>{selected=m.day;renderMission();renderJournal();switchTab("home");$("missionCard").scrollIntoView({block:"nearest",behavior:"smooth"});});grid.append(b);
    }
    $("journalCount").textContent=state.claimed.length+" di 13 regali ricevuti";
  }
  function renderCloset(){
    const list=$("accessories");list.replaceChildren();
    const bare=el("button","closet-item"+(!state.equipped?" equipped":""));bare.type="button";bare.append(el("span","item-icon","🐱"),el("span","","Senza accessori"));bare.addEventListener("click",()=>{M.equip(state,"");save();renderAll();});list.append(bare);
    for(const m of M.missions){
      const owned=state.owned.includes(m.gift),b=el("button","closet-item"+(state.equipped===m.gift?" equipped":""));b.type="button";b.disabled=!owned;
      b.append(el("span","item-icon",owned?symbols[m.gift]:"🔒"),el("span","",m.giftName),el("small","",owned?(state.equipped===m.gift?"Indossato":"Indossa"):"Dal "+m.day+" dicembre"));
      b.addEventListener("click",()=>{M.equip(state,m.gift);save();renderAll();feedback("Che stile, miao!");});list.append(b);
    }
    const store=$("shopItems");store.replaceChildren();
    for(const item of M.shop){
      const owned=state.owned.includes(item.id),active=state.room.includes(item.id),b=el("button","shop-item");b.type="button";b.disabled=!owned&&state.coins<item.cost;
      b.append(el("span","item-icon",symbols[item.id]),el("span","shop-name",item.name),el("small","",owned?(active?"Rimuovi":"Metti in casa"):"◈ "+item.cost));
      b.addEventListener("click",()=>{if(owned)M.roomToggle(state,item.id);else M.buy(state,item.id);save();renderAll();});store.append(b);
    }
  }
  function renderAll(){M.tick(state);renderPet();renderMission();renderJournal();renderCloset();$("bestFish").textContent=state.bestFish+" pesciolini";$("bestMemory").textContent=state.bestMemory?"4 coppie trovate":"Nessun record";}
  function switchTab(name){if(activeGame)closeGame();tab=name;for(const t of ["home","games","closet","journal"]){$("panel-"+t).hidden=t!==name;const b=$("tab-"+t);b.classList.toggle("active",t===name);b.setAttribute("aria-selected",String(t===name));}renderAll();}
  for(const t of ["home","games","closet","journal"])$("tab-"+t).addEventListener("click",()=>switchTab(t));
  let careCooldown=0;
  function doCare(k){
    if(Date.now()<careCooldown)return;
    if(!M.care(state,k,selected,maxDay()))return;
    careCooldown=Date.now()+350;save();renderAll();feedback(M.actions[k].msg,k);
    if(M.progress(state,selected).complete&&!state.claimed.includes(selected))$("claim").focus({preventScroll:true});
  }
  for(const k of ["feed","cuddle","clean","nap"])$("care-"+k).addEventListener("click",()=>doCare(k));
  $("petTouch").addEventListener("click",()=>doCare("cuddle"));
  $("claim").addEventListener("click",()=>{if(!M.claim(state,selected,maxDay()))return;save();renderAll();feedback("Un regalo tutto mio! Miao!","gift");$("rewardToast").textContent="🎁 "+M.mission(selected).giftName+" sbloccato! +10 ◈";$("rewardToast").hidden=false;clearTimeout($("rewardToast")._timer);$("rewardToast")._timer=setTimeout(()=>$("rewardToast").hidden=true,3500);});
  $("nameForm").addEventListener("submit",e=>{e.preventDefault();const n=$("nameInput").value.trim().slice(0,20);if(n){state.name=n;save();renderPet();feedback("Miao! Mi piace il mio nome!");}});
  function closeGame(){if(activeGame){activeGame.cleanup();activeGame=null;}$("gameBox").hidden=true;$("gameArea").replaceChildren();$("gameResult").textContent="";}
  $("closeGame").addEventListener("click",closeGame);
  function openGame(title,description){
    closeGame();$("gameTitle").textContent=title;$("gameDesc").textContent=description;$("gameBox").hidden=false;$("gameBox").scrollIntoView({block:"nearest"});
  }
  function award(k,score,missionDay){
    const ok=M.care(state,k,missionDay,maxDay(),Date.now(),score);if(ok){save();renderAll();$("gameResult").textContent="Vittoria! +5 ◈, +8 XP e missione aggiornata.";}else $("gameResult").textContent="Riprova: manca poco!";
    return ok;
  }
  function startFish(){
    openGame("Pesca miao","Tocca il pesciolino che appare nel laghetto. Hai 15 secondi: prendine almeno 6!");
    const area=$("gameArea"),hud=el("div","mini-hud"),points=el("strong","","0 / 6"),clock=el("span","","15 s"),pond=el("div","pond");hud.append(points,clock);area.append(hud,pond);
    const fish=el("button","fish-target","🐟");fish.type="button";fish.setAttribute("aria-label","Pesciolino da prendere");pond.append(fish);
    let score=0,ended=false,deadline=Date.now()+15000,timer,moveTimer,last=-1;const missionDay=selected;
    const positions=[[18,20],[72,28],[45,65],[79,72],[23,72],[51,23],[12,47],[86,42],[45,42]];
    function move(){let next;do{next=Math.floor(Math.random()*positions.length);}while(next===last);last=next;const p=positions[next];fish.style.left=p[0]+"%";fish.style.top=p[1]+"%";}
    function finish(){if(ended)return;ended=true;clearInterval(timer);clearInterval(moveTimer);fish.disabled=true;fish.hidden=true;clock.textContent="0 s";points.textContent=score+" pesciolini";award("play",score,missionDay);const b=el("button","primary","Gioca ancora");b.addEventListener("click",startFish);area.append(b);}
    fish.addEventListener("click",()=>{if(ended||Date.now()>=deadline){finish();return;}score++;points.textContent=score+" / 6";move();});
    timer=setInterval(()=>{const ms=deadline-Date.now();clock.textContent=Math.max(0,Math.ceil(ms/1000))+" s";if(ms<=0)finish();},100);
    moveTimer=setInterval(move,900);activeGame={cleanup(){ended=true;clearInterval(timer);clearInterval(moveTimer);}};move();
  }
  function startMemory(){
    openGame("Memory dei gattini","Scopri le quattro coppie di simboli. Completa il mazzo per vincere!");
    const area=$("gameArea"),hud=el("div","mini-hud"),points=el("strong","","0 / 4 coppie"),moves=el("span","","0 tentativi"),board=el("div","memory-grid");hud.append(points,moves);area.append(hud,board);
    const deck=["🐟","♡","✦","☾","🐟","♡","✦","☾"];for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}
    let first=null,lock=false,found=0,tries=0,timer=0,ended=false;const missionDay=selected,cards=[];
    function flip(i){if(ended||lock||cards[i].disabled||first===i)return;const b=cards[i];b.textContent=deck[i];b.classList.add("flipped");if(first===null){first=i;return;}tries++;moves.textContent=tries+" tentativi";const j=first;first=null;lock=true;if(deck[i]===deck[j]){cards[i].disabled=cards[j].disabled=true;cards[i].classList.add("matched");cards[j].classList.add("matched");found++;points.textContent=found+" / 4 coppie";lock=false;if(found===4){ended=true;award("memory",4,missionDay);const r=el("button","primary","Gioca ancora");r.addEventListener("click",startMemory);area.append(r);}}else timer=setTimeout(()=>{for(const n of [i,j]){cards[n].textContent="?";cards[n].classList.remove("flipped");}lock=false;},650);}
    for(let i=0;i<deck.length;i++){const b=el("button","memory-card","?");b.type="button";b.setAttribute("aria-label","Carta "+(i+1));b.addEventListener("click",()=>flip(i));cards.push(b);board.append(b);}
    activeGame={cleanup(){ended=true;clearTimeout(timer);}};
  }
  $("fishGame").addEventListener("click",startFish);$("memoryGame").addEventListener("click",startMemory);
  $("quickPlay").addEventListener("click",()=>{switchTab("games");startFish();});
  $("quickMemory").addEventListener("click",()=>{switchTab("games");startMemory();});
  M.tick(state);save();renderAll();
  let lastDay=today().day;
  setInterval(()=>{M.tick(state);if(today().day!==lastDay){lastDay=today().day;selected=Math.max(12,lastDay);renderAll();}else renderPet();save();},60000);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden){try{const raw=localStorage.getItem(key);if(raw)state=M.normalize(JSON.parse(raw));}catch(e){}M.tick(state);renderAll();save();}});
  window.addEventListener("pagehide",()=>{M.tick(state);save();if(activeGame)activeGame.cleanup();});
}
