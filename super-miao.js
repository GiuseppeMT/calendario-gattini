"use strict";
function miaoEngine(){
  const W=384,H=224,L=2640,G=186,required=15;
  const ground=[[0,344],[428,754],[850,1090],[1268,1500],[1608,1818],[1973,2170],[2333,L]];
  const platforms=[[142,150,44],[255,121,42],[491,146,46],[648,112,43],[916,144,44],[1035,120,42],[1140,145,42],[1198,116,40],[1295,149,43],[1433,111,42],[1540,152,35],[1670,151,46],[1770,115,42],[1870,145,38],[1925,122,36],[2025,151,48],[2120,112,42],[2220,145,40],[2280,119,38],[2385,148,43],[2510,111,44]];
  const hearts=[[87,166],[164,131],[277,77],[459,166],[515,127],[670,68],[880,166],[1218,97],[1318,130],[1454,67],[1640,166],[1943,103],[2049,132],[2299,100],[2407,129],[2532,67]];
  const checkpoints=[24,448,870,1288,1628,1993,2353];
  const signs=[[32,"CASA"],[454,"1 · TETTI"],[876,"2 · BOSCO"],[1290,"3 · NEVE"],[1630,"4 · PONTI"],[1996,"5 · STELLE"],[2355,"6 · CASA"]];
  const enemies=[[202,245],[565,630],[945,1008],[1360,1416],[1718,1752],[2090,2115],[2460,2497],[302,329],[700,735],[1470,1490],[2555,2570]];
  const spikes=[[110,128],[470,487],[705,720],[901,913],[1350,1363],[1650,1666],[2040,2053],[2440,2455]];
  const s={x:24,y:G-24,vx:0,vy:0,grounded:true,facing:1,coyote:.1,buffer:0,held:false,collected:new Set(),checkpoint:0,time:0,falls:0,won:false,notice:0,flash:0,walk:0,hit:0};
  const reset=()=>{Object.assign(s,{x:checkpoints[s.checkpoint],y:G-24,vx:0,vy:0,grounded:true,coyote:.1,buffer:0,held:false,flash:.85});};
  function enemyAt(i){const [a,b]=enemies[i];return a+(b-a)*(.5+.5*Math.sin(s.time*(2.8+(i%3)*.45)+i*1.7));}
  const surfaces=[...ground.map(([a,b])=>[a,G,b-a]),...platforms];
  function step(dt,input){
    if(s.won)return;
    dt=Math.min(.04,Math.max(0,dt));s.time+=dt;s.notice=Math.max(0,s.notice-dt);s.flash=Math.max(0,s.flash-dt);s.hit=Math.max(0,s.hit-dt);
    const dir=(input.right?1:0)-(input.left?1:0);
    if(dir)s.facing=dir;
    s.vx=dir*145;s.walk+=Math.abs(s.vx)*dt/11;
    if(input.jump&&!s.held)s.buffer=.10;else s.buffer=Math.max(0,s.buffer-dt);
    s.held=!!input.jump;
    s.coyote=s.grounded?.075:Math.max(0,s.coyote-dt);
    if(s.buffer>0&&s.coyote>0){s.vy=-320;s.grounded=false;s.coyote=0;s.buffer=0;}
    if(!input.jump&&s.vy< -135)s.vy=-135; // short tap = short jump, hold for height
    const oldBottom=s.y+24;
    s.x=Math.max(4,Math.min(L-20,s.x+s.vx*dt));
    s.vy=Math.min(440,s.vy+760*dt);s.y+=s.vy*dt;s.grounded=false;
    let landed=Infinity;
    if(s.vy>=0)for(const [x,y,w] of surfaces){if(s.x+15>x&&s.x<x+w&&oldBottom<=y+.1&&s.y+24>=y)landed=Math.min(landed,y);}
    if(landed<Infinity){s.y=landed-24;s.vy=0;s.grounded=true;}
    if(s.grounded&&Math.abs(s.y+24-G)<1)for(let i=1;i<checkpoints.length;i++){if(s.x>=checkpoints[i]&&s.x<checkpoints[i]+110)s.checkpoint=Math.max(s.checkpoint,i);}
    for(let i=0;i<hearts.length;i++){if(s.collected.has(i))continue;const [x,y]=hearts[i];if(Math.abs(s.x+8-x)<17&&Math.abs(s.y+12-y)<19){s.collected.add(i);if(input.onHeart)input.onHeart();}}
    if(s.flash===0)for(const [a,b] of spikes){if(s.x+13>a&&s.x+2<b&&s.y+24>G-10&&s.y<G){s.falls++;s.hit=1.6;reset();if(input.onHit)input.onHit();return;}}
    if(s.flash===0)for(let i=0;i<enemies.length;i++){const x=enemyAt(i);if(s.x+15>x-8&&s.x<x+8&&s.y+24>G-12&&s.y<G){s.falls++;s.hit=1.6;reset();if(input.onHit)input.onHit();return;}}
    if(s.y>H+55){s.falls++;reset();if(input.onHit)input.onHit();}
    if(s.x>L-82&&s.grounded){if(s.collected.size>=required){s.won=true;}else{s.notice=2.5;s.x=Math.min(s.x,L-62);}}
  }
  return {W,H,L,G,ground,platforms,hearts,checkpoints,signs,enemies,spikes,enemyAt,required,s,step,reset};
}

function renderSuperMiao(host,doc=document){
  const game=miaoEngine(), {W,H,L,G,ground,platforms,hearts,signs,enemies,spikes,enemyAt,required,s}=game;
  const win=doc.defaultView||window;
  const modal=host.closest(".paper-dialog");
  function el(tag,cls,txt){const e=doc.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;}
  const root=el("section","miao-game");
  const hud=el("div","miao-hud");
  const count=el("span","miao-hud-hearts","♥ 0 / "+hearts.length), progress=el("span","miao-hud-progress","01 · IL VIAGGIO"), sound=el("button","miao-sound","♫");sound.type="button";sound.setAttribute("aria-label","Attiva effetti sonori");sound.setAttribute("aria-pressed","false");
  hud.append(count,progress,sound);
  const stage=el("div","miao-stage");
  const canvas=el("canvas","miao-canvas");canvas.width=W;canvas.height=H;canvas.setAttribute("aria-label","Super Miao Bros, un mondo innevato con piattaforme e cuori da raccogliere");
  const overlay=el("div","miao-overlay");
  const tag=el("p","miao-tag","11 DICEMBRE · CHALLENGE EDITION");
  const heading=el("h3","miao-logo","SUPER MIAO BROS");
  const sub=el("p","miao-subtitle","La missione della gattina");
  const intro=el("p","miao-intro","Sfida arcade: 15 cuori su 16, burroni, ghiaccio e palle di neve. Tieni premuto SALTA per i salti più alti!");
  const start=el("button","miao-start","INIZIA ▶");start.type="button";
  overlay.append(tag,heading,sub,intro,start);
  stage.append(canvas,overlay);
  const controls=el("div","miao-controls");
  const arrows=el("div","miao-arrows");
  const left=el("button","miao-key","◀"),right=el("button","miao-key","▶"),jump=el("button","miao-key miao-jump","↑ SALTA");
  [[left,"Sinistra"],[right,"Destra"],[jump,"Salta"]].forEach(([b,label])=>{b.type="button";b.setAttribute("aria-label",label);});
  arrows.append(left,right);controls.append(arrows,jump);
  const tip=el("p","miao-tip","Tocco breve = salto corto. Tieni premuto per saltare più in alto e superare i burroni.");
  const announce=el("p","miao-sr");announce.setAttribute("role","status");
  const final=el("div","miao-final");final.hidden=true;
  const finalTitle=el("h3","miao-final-title","MISSIONE COMPIUTA!");
  const finalText=el("p","miao-final-text","Non importa quanti livelli ci siano, il mio posto preferito resta sempre accanto a te.");
  const reward=el("p","miao-reward","100 coccoline + 1 bacino immediato ♡");
  const replay=el("button","miao-start","GIOCA ANCORA ↻");replay.type="button";
  final.append(finalTitle,finalText,reward,replay);
  stage.append(final);root.append(hud,stage,controls,tip,announce);host.replaceChildren(root);
  const ctx=canvas.getContext("2d");if(!ctx){intro.textContent="Il browser non supporta il gioco. Prova con Safari o Chrome.";start.disabled=true;return;}
  ctx.imageSmoothingEnabled=false;
  let mode="intro",raf=0,previous=0,acc=0,camera=0,ending=0,disposed=false,audio=null,sfx=false;
  const held={left:new Set(),right:new Set(),jump:new Set()};const keys={ArrowLeft:"left",a:"left",A:"left",ArrowRight:"right",d:"right",D:"right",ArrowUp:"jump",w:"jump",W:"jump"," ":"jump"};
  const clear=()=>{for(const k in held)held[k].clear();[left,right,jump].forEach(b=>b.classList.remove("miao-pressed"));};
  function tone(freq,duration=.09,delay=0){
    if(!sfx||!audio)return;
    try{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay;o.type="triangle";o.frequency.value=freq;g.gain.setValueAtTime(.035,t);g.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+duration+.01);}catch{}
  }
  sound.addEventListener("click",()=>{sfx=!sfx;sound.setAttribute("aria-pressed",String(sfx));sound.setAttribute("aria-label",sfx?"Disattiva effetti sonori":"Attiva effetti sonori");sound.textContent=sfx?"♪":"♫";if(sfx){try{audio||=new (win.AudioContext||win.webkitAudioContext)();audio.resume();tone(660);}catch{sfx=false;}}});
  function bind(b,k){
    const touchNative="ontouchstart" in win;
    const down=(id)=>{if(mode!=="play")return;held[k].add(id);b.classList.add("miao-pressed");};
    const up=(id)=>{held[k].delete(id);if(!held[k].size)b.classList.remove("miao-pressed");};
    b.addEventListener("pointerdown",e=>{if(touchNative&&e.pointerType==="touch")return;e.preventDefault();down("p"+e.pointerId);try{b.setPointerCapture(e.pointerId);}catch{}});
    for(const name of ["pointerup","pointercancel","lostpointercapture"])b.addEventListener(name,e=>{if(touchNative&&e.pointerType==="touch")return;up("p"+e.pointerId);});
    b.addEventListener("touchstart",e=>{if(e.cancelable)e.preventDefault();for(const t of e.changedTouches)down("t"+t.identifier);},{passive:false});
    for(const name of ["touchend","touchcancel"])b.addEventListener(name,e=>{if(e.cancelable)e.preventDefault();for(const t of e.changedTouches)up("t"+t.identifier);},{passive:false});
    b.addEventListener("touchmove",e=>{if(e.cancelable)e.preventDefault();},{passive:false});
  }
  bind(left,"left");bind(right,"right");bind(jump,"jump");
  function keydown(e){const k=keys[e.key];if(mode!=="play"||!k)return;e.preventDefault();held[k].add("k"+e.key);}
  function keyup(e){const k=keys[e.key];if(k)held[k].delete("k"+e.key);}
  win.addEventListener("keydown",keydown);win.addEventListener("keyup",keyup);win.addEventListener("blur",clear);
  function cleanup(){if(disposed)return;disposed=true;clear();win.cancelAnimationFrame(raf);win.removeEventListener("keydown",keydown);win.removeEventListener("keyup",keyup);win.removeEventListener("blur",clear);if(audio)audio.close().catch(()=>{});}
  modal?.addEventListener("close",cleanup,{once:true});
  function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h));}
  function pixel(x,y,rows,pal,scale=1,flip=false){for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++){const c=pal[rows[j][i]];if(c)rect(x+(flip?rows[j].length-1-i:i)*scale,y+j*scale,scale,scale,c);}}
  const cat=[".oo......oo.",".obo....obo.",".oboooooobo.","obbbbbbbbbbo","obwbbbbbbwbo","obkbbbbbbkbo","obbbbppbbbbo",".obbbbbbbbo.","..ooobbooo..","...obbbbo...","..obbbbbboo.","..obbbbbbbbo","..obbbbo..oo","..obbbbo....","..oo..oo...."];
  const pal={o:"#40313c",b:"#e7ac83",w:"#fff7df",k:"#382b35",p:"#b95766"};
  const other={...pal,b:"#b4a1bf",p:"#ce717b"};
  const heart=[".rr.rr.","rrrrrrr","rrrrrrr",".rrrrr.","..rrr..","...r..."];
  function drawHeart(x,y,scale=2,color="#ed7b87"){pixel(x,y,heart,{r:color},scale);}
  function catAt(x,y,kind,flip,walk=0){const sprite=cat.slice();if(walk%2===1)sprite[14]=".oo....oo...";pixel(x-3,y-3,sprite,kind==="other"?other:pal,2,flip);}
  function tree(x,y,sz=1){rect(x-2*sz,y-8*sz,4*sz,8*sz,"#6b4c53");for(let j=0;j<3;j++){const w=(8+j*4)*sz;rect(x-w/2,y-(25-j*6)*sz,w,4*sz,"#325653");rect(x-w/2+sz,y-(25-j*6)*sz,w-2*sz,sz,"#d1e5d6");}rect(x-2*sz,y-29*sz,4*sz,5*sz,"#52716a");}
  function house(x,y,w,h,variant){const roof=variant?"#805565":"#996875";rect(x,y-h,w,h,"#bc8d82");rect(x-4,y-h-5,w+8,5,roof);for(let n=0;n<5;n++)rect(x+n*2-2,y-h-5-n*3,w+4-n*4,4,roof);rect(x-4,y-h-6,w+8,2,"#f4dfd1");rect(x+w-9,y-h-16,4,10,"#6c4a59");rect(x+5,y-h+7,7,9,"#f8cb80");rect(x+w-12,y-h+7,7,9,"#f8cb80");rect(x+Math.floor(w/2)-4,y-15,8,15,"#765360");}
  function text(txt,x,y,color="#fff4dd",size=8,align="left"){ctx.font="bold "+size+"px monospace";ctx.textAlign=align;ctx.fillStyle=color;ctx.fillText(txt,Math.floor(x),Math.floor(y));}
  function draw(){
    const t=s.time+ending;
    const grad=ctx.createLinearGradient(0,0,0,H);grad.addColorStop(0,"#333951");grad.addColorStop(.58,"#8c7188");grad.addColorStop(1,"#e9b59f");ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
    rect(302,22,23,23,"#f8dca9");rect(298,27,31,13,"#f8dca9");rect(307,18,13,31,"#f8dca9");rect(316,23,10,7,"#efd09d");
    for(let i=0;i<42;i++){let x=((i*73+17)%W-camera*.06+W*20)%W,y=(i*37+9)%113;rect(x,y,i%7===0?2:1,1,i%3===0?"#fae4bb":"#b9b0c1");}
    for(let i=-1;i<10;i++){let x=i*56-((camera*.17)%56),ht=22+(i*19+150)%44;rect(x,151-ht,40,ht+42,"#655c76");rect(x+7,145-ht,26,6,"#756781");}
    for(let i=-1;i<12;i++){let x=i*43-((camera*.34)%43);if(Math.floor(camera/430)===1||Math.floor(camera/430)===2)tree(x,179,1.4);else house(x,181,31,25+((i+15)*13)%22,i%2===0);}
    ctx.save();ctx.translate(-Math.floor(camera),0);
    for(const [a,b] of ground){rect(a,G,b-a,H-G,"#554450");rect(a,G,b-a,7,"#ecdfcb");rect(a,G+7,b-a,3,"#aab4af");for(let x=a+4;x<b-4;x+=18){rect(x,G+15,9,3,"#766171");rect(x+7,G+29,6,2,"#786373");}}
    for(const [x,y,w] of platforms){rect(x,y,w,9,"#775260");rect(x,y,w,3,"#f6dfc7");rect(x+2,y+9,w-4,2,"#4d4054");for(let j=7;j<w-5;j+=12)rect(x+j,y+5,4,2,"#ae7a7a");}
    for(const [x,label] of signs){rect(x,G-22,3,22,"#76515c");rect(x-3,G-25,Math.max(35,label.length*5+5),10,"#594150");text(label,x,G-18,"#f7dcb6",6);}
    for(let i=0;i<hearts.length;i++){if(s.collected.has(i))continue;const [x,y]=hearts[i];drawHeart(x-7,y-6+Math.round(Math.sin(t*4+i)*2));rect(x-4,y-4+Math.round(Math.sin(t*4+i)*2),2,2,"#ffc5bd");}
    for(const [a,b] of spikes){for(let x=a;x<b;x+=6){rect(x,G-3,6,3,"#a3d8e0");rect(x+1,G-7,4,4,"#c0e8ed");rect(x+2,G-11,2,4,"#ecfbff");}rect(a,G,b-a,1,"#7598ab");}
    for(let i=0;i<enemies.length;i++){const x=enemyAt(i),y=G-14;rect(x-5,y,10,2,"#f8eadd");rect(x-8,y+2,16,10,"#e3ddd7");rect(x-5,y+12,10,2,"#c0bdc9");rect(x-5,y+3,4,3,"#fff8e9");rect(x+3,y+7,2,2,"#9d90a6");rect(x-2,y+9,3,2,"#aa99a7");}
    for(let i=1;i<game.checkpoints.length;i++){const x=game.checkpoints[i]-8;rect(x,G-38,2,38,"#c4a58c");rect(x+2,G-38,13,8,i<=s.checkpoint?"#e9b786":"#8c7c97");rect(x+2,G-30,9,3,i<=s.checkpoint?"#d79578":"#766981");}
    const gx=L-45;rect(gx-20,G-49,42,49,"#654551");rect(gx-23,G-51,48,5,"#f2d4b8");rect(gx-18,G-45,38,43,"#b47a75");rect(gx-10,G-33,20,33,"#493c50");rect(gx-25,G-54,52,3,"#8a5764");drawHeart(gx-6,G-66,2,"#f2a0a4");
    if(mode==="end"){const p=Math.min(1,ending/1.1);catAt(gx-30+18*p,G-24,"self",false);catAt(gx+8-12*p,G-24,"other",true);for(let i=0;i<6;i++)drawHeart(gx-16+i*7,G-35-((ending*18+i*9)%35),1,"#ffc0b6");}
    else {catAt(gx+8,G-24,"other",true);if(s.flash===0||Math.floor(s.flash*25)%2===0)catAt(s.x,s.y,"self",s.facing<0,s.grounded&&s.vx?Math.floor(s.walk):0);}
    ctx.restore();
    for(let i=0;i<29;i++){let x=((i*79+Math.floor(t*4))%W+W)%W,y=(i*47+t*(5+i%3))%H;rect(x,y,1+(i%9===0?1:0),1,"#f8eadd");}
    if(s.notice>0&&mode==="play"){rect(42,8,W-84,22,"#493844");text("Servono almeno 15 cuori! Torna indietro.",W/2,22,"#fff0ce",8,"center");}
    if(s.hit>0&&mode==="play"){rect(60,8,W-120,22,"#493844");text("Occhio al ghiaccio e alle palle di neve!",W/2,22,"#fff0ce",8,"center");}
    if(mode==="intro"){rect(0,H-15,W,15,"#3e3442");text("ALESSIA  ·  PLAYER 01",W/2,H-5,"#f2d7ba",8,"center");}
  }
  function updateHud(){count.textContent="♥ "+s.collected.size+" / "+hearts.length;const zone=game.checkpoints.filter(x=>s.x>=x).length;progress.textContent=String(Math.max(1,zone)).padStart(2,"0")+" / 07 · "+["TETTI","VILLAGGIO","BOSCO","NEVE","PONTI","STELLE","CASA"][Math.max(0,zone-1)];}
  function finish(){mode="end";ending=0;clear();controls.hidden=true;tip.hidden=true;announce.textContent="Missione compiuta, hai trovato il tuo gattino!";[523,659,784,1047].forEach((n,i)=>tone(n,.22,i*.11));}
  function loop(now){if(disposed)return;const dt=previous?Math.min(.05,(now-previous)/1000):0;previous=now;
    if(mode==="play"){
      acc+=dt;while(acc>=1/120){game.step(1/120,{left:held.left.size>0,right:held.right.size>0,jump:held.jump.size>0,onHeart:()=>{tone(880);announce.textContent="Cuore raccolto!";},onHit:()=>{tone(180,.18);announce.textContent="Riprova dal checkpoint, i cuori sono salvi.";}});acc-=1/120;if(s.won){finish();break;}}
      camera=Math.max(0,Math.min(L-W,s.x-W*.38));updateHud();
    }else if(mode==="end"){ending+=dt;camera=L-W;if(ending>1.3)final.hidden=false;}
    draw();raf=win.requestAnimationFrame(loop);
  }
  function begin(){Object.assign(s,{x:24,y:G-24,vx:0,vy:0,grounded:true,facing:1,coyote:.1,buffer:0,held:false,checkpoint:0,time:0,falls:0,won:false,notice:0,flash:0,walk:0,hit:0});s.collected.clear();mode="play";camera=0;ending=0;acc=0;clear();overlay.hidden=true;final.hidden=true;controls.hidden=false;tip.hidden=false;updateHud();announce.textContent="Partita iniziata.";}
  start.addEventListener("click",begin);replay.addEventListener("click",begin);draw();raf=win.requestAnimationFrame(loop);
}
