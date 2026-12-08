/*
 * CONTENUTI MODIFICABILI
 * Cambia title e body per personalizzare ogni giorno. Puoi usare \n per andare a capo.
 * Non inserire foto private se il sito viene pubblicato in un repository pubblico.
 */
const surprises = [
  { day: 1, title: "Un cioccolatino e un pensiero", body: "Ti ho preparato un secondo calendario da aprire insieme a quello Kinder. Ogni giorno, mentre ti mangi il cioccolatino, apri anche la casella qui. Dentro ci trovi un piccolo pensiero da parte mia.\n\nMiaoo ♡" },
  { day: 2, title: "Pass per coccoline istantanee", body: "Mostrami questo pass quando vuoi e partono subito le coccoline. Se lo stai leggendo con me accanto, puoi riscattarlo adesso. ♡" },
  { day: 3, title: "3 dicembre", body: "AFRICAAAAAA", photo: "assets/africa-natale.png" },
  { day: 4, title: "Edizione speciale per Alessia", body: "Miao miao sei in copertina, per un anno!", photo: "data:image/webp;base64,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", photoAlt: "Copertina personalizzata di Vogue con Alessia nel deserto" },
  { day: 5, title: "Una canzone per te", body: "Inquadra il codice da Spotify per ascoltare la canzone che ho scelto per te. ♡", photo: "assets/spotify-4.jpeg", photoAlt: "Codice Spotify della canzone del 5 dicembre" },
  { day: 6, title: "Un regalo da Spike", body: "Alessia, hai vinto un Brawl Pass! Te lo annuncia Spike in persona. 🌵", photo: "assets/spike-cactus.png", photoAlt: "Spike, il cane, indossa un costume verde da cactus" },
  { day: 7, title: "Una cena per due", body: "Miao miao, hai vinto una cena romantica fuori con il tuo gattino. Quando vuoi, offro io! ♡", photo: "assets/buono-cena-7.svg", photoAlt: "Buono per una cena romantica per due, valido per una serata a scelta" },
  { day: 8, title: "Quanto conosci il tuo gattino?", body: "", quiz: true },
  ...Array.from({ length: 15 }, (_, i) => ({ day: i + 9, title: `Sorpresa del ${i + 9} dicembre`, body: "Contenuto provvisorio — sostituisci questo testo con una dedica, una foto, un buono o una piccola attività da fare insieme." })),
  { day: 24, title: "Il regalo più bello", body: "Siamo arrivati alla vigilia. Questa è la casella finale: qui potrai inserire una lettera speciale, un video o l’indizio per il regalo vero.\n\nContenuto provvisorio, pronto per diventare il vostro finale. ♡", finale: true }
];

const ROME = "Europe/Rome";
const PREVIEW = new URLSearchParams(location.search).get("preview") === "1";
const STORAGE_KEY = PREVIEW ? "calendario-gattini-preview-v2" : "calendario-gattini-opened-v2";
const doorsEl = document.querySelector("#doors");
const dialog = document.querySelector("#surpriseDialog");
const albumDialog = document.querySelector("#albumDialog");
const opened = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
let soundOn = false;
let audioContext;

function romeParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: ROME, year:"numeric", month:"2-digit", day:"2-digit", hour:"2-digit", minute:"2-digit", second:"2-digit", hourCycle:"h23" }).formatToParts(date);
  return Object.fromEntries(parts.map(p => [p.type, Number(p.value)]));
}

function isUnlocked(day) {
  if (PREVIEW) return true;
  const p = romeParts();
  if (p.year > 2026) return true;
  if (p.year < 2026 || p.month < 12) return false;
  return p.month > 12 || p.day >= day;
}

function createDoors() {
  const positions = [
    [5.1,14.1,10.8,11.0],[17.9,14.4,10.6,10.5],[71.2,14.0,10.6,10.6],[83.9,14.0,10.8,10.7],
    [5.1,26.6,10.8,10.7],[17.8,26.3,10.8,11.1],[71.2,26.4,10.6,10.8],[83.9,26.5,10.8,10.8],
    [5.1,39.0,10.8,10.8],[17.8,39.0,10.7,10.8],[71.2,39.0,10.6,10.8],[83.9,39.0,10.8,10.8],
    [5.1,51.7,10.8,10.7],[17.8,51.5,10.8,10.9],[71.2,51.7,10.6,10.7],[83.9,51.7,10.8,10.7],
    [5.1,64.2,10.8,10.7],[17.8,64.1,10.8,10.8],[71.2,64.2,10.6,10.7],[83.9,64.2,10.8,10.7],
    [9.9,76.4,10.5,11.1],[22.0,76.5,10.5,10.9],[68.5,76.4,10.6,11.1],[83.9,76.4,10.8,11.1]
  ];
  doorsEl.replaceChildren(...surprises.map(({day}) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `door${opened.has(day) ? " is-open" : ""}`;
    button.dataset.day = day;
    const [left,top,width,height] = positions[day - 1];
    Object.assign(button.style,{left:`${left}%`,top:`${top}%`,width:`${width}%`,height:`${height}%`});
    const unlocked = isUnlocked(day);
    button.disabled = !unlocked;
    button.setAttribute("aria-label", unlocked ? `Apri la casella ${day}` : `Casella ${day}, disponibile il ${day} dicembre 2026`);
    button.innerHTML = `${day}${unlocked ? "" : '<span class="lock">CHIUSA</span>'}`;
    button.addEventListener("click", () => openSurprise(day));
    return button;
  }));
  const available = surprises.filter(x => isUnlocked(x.day) && !opened.has(x.day));
  document.querySelector("#statusHint").textContent = PREVIEW ? "Modalità anteprima: tutte le caselle sono disponibili." : available.length ? `${available.length} ${available.length === 1 ? "sorpresa ti aspetta" : "sorprese ti aspettano"}.` : "Torna domani: la prossima casella si aprirà a mezzanotte.";
}

document.querySelector("#todayButton").addEventListener("click", () => {
  const p = romeParts();
  const day = PREVIEW ? (surprises.find(item => !opened.has(item.day))?.day || 24) : (p.year === 2026 && p.month === 12 ? Math.min(24, p.day) : 1);
  if (isUnlocked(day)) openSurprise(day);
  else document.querySelector("#statusHint").textContent = "La prima casella si aprirà il 1° dicembre 2026.";
});

function renderGattiniQuiz(host, doc = document) {
  const questions = [
    {q:"Qual è l’habitat naturale dei gattini?", a:["Il divano sotto una coperta","Il deserto africano","Ovunque, purché insieme"], correct:2},
    {q:"Qual è la principale fonte di energia dei gattini?", a:["Le coccoline","La fotosintesi","Il caffè"], correct:0},
    {q:"Qual è il prossimo viaggio dei gattini?", a:["Islanda","Madeira","Giappone"], correct:1},
    {q:"Qual è il verso ufficiale dei gattini?", a:["Bau","Miao miao","Buongiorno"], correct:1},
    {q:"Quanto ti ama il tuo gattino?", a:["Abbastanza","Tantissimo","Più di quanto sia scientificamente misurabile"], correct:2}
  ];
  let n=0, score=0, selected=-1;
  function make(tag, cls, value) {
    const e=doc.createElement(tag); if(cls) e.className=cls; if(value!==undefined) e.textContent=value; return e;
  }
  function button(label, cls, action) {
    const b=make("button",cls,label); b.type="button"; b.addEventListener("click",action); return b;
  }
  function paint() {
    const panel=make("section","kitty-quiz");
    panel.append(make("div","kitty-emblem","🐈‍⬛ ♡ 🐈"));
    if(n===questions.length){
      const cert=make("div","kitty-certificate");
      cert.append(make("p","kitty-kicker","DIPLOMA UFFICIALE"),make("h3","","Gattina qualificata"),make("p","kitty-recipient","Conferito ad Alessia"),make("p","kitty-score",score+"/5"),make("p","","Hai vinto un bacio, 100 coccoline e un gattino a tempo indeterminato."),make("div","kitty-stamp","🐾"),make("p","kitty-signature","Firmato: il tuo gattino ♡"));
      panel.append(cert,button("Rigioca","kitty-next",()=>{n=0;score=0;selected=-1;paint();}));
    } else {
      const current=questions[n];
      const progress=make("div","kitty-progress");
      progress.setAttribute("aria-label","Domanda "+(n+1)+" di "+questions.length);
      questions.forEach((_,i)=>progress.append(make("span",i<=n?"filled":"")));
      const question=make("h3","kitty-question",current.q);
      panel.append(progress,make("p","kitty-kicker","DOMANDA "+(n+1)+" DI "+questions.length),question);
      current.a.forEach((answer,i)=>{
        const state=selected===i?(i===current.correct?" correct":" incorrect"):(selected!==-1&&i===current.correct?" correct":"");
        const b=button(answer,"kitty-option"+state,()=>{if(selected!==-1)return; selected=i;if(i===current.correct)score++;paint();});
        b.disabled=selected!==-1;
        panel.append(b);
      });
      if(selected!==-1){
        const feedback=make("p","kitty-feedback",selected===current.correct?"Miaooo! Risposta corretta!":"Miao? Il gattino è perplesso.");
        feedback.setAttribute("role","status");
        panel.append(feedback,button(n===questions.length-1?"Scopri il premio":"Prossima domanda","kitty-next",()=>{n++;selected=-1;paint();}));
      }
    }
    host.replaceChildren(panel);
  }
  paint();
}

function openSurprise(day) {
  const item = surprises.find(x => x.day === day);
  if (!item || !isUnlocked(day)) return;
  opened.add(day);
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...opened]));
  document.querySelector("#surpriseKicker").textContent = `GIORNO ${day} · DICEMBRE 2026`;
  document.querySelector("#surpriseTitle").textContent = item.title;
  document.querySelector("#surpriseBody").textContent = item.body;
  if (item.quiz) renderGattiniQuiz(document.querySelector("#surpriseBody"));
  const photo = document.querySelector("#surprisePhoto");
  photo.hidden = !item.photo;
  photo.alt = item.photoAlt || "Due persone con cappellini di Natale davanti a un tramonto nel deserto";
  if (item.photo) photo.src = item.photo;
  else photo.removeAttribute("src");
  const gift = document.querySelector("#giftAnimation");
  const content = document.querySelector("#surpriseContent");
  gift.hidden = false; content.hidden = true;
  dialog.showModal(); playChime(item.finale);
  setTimeout(() => { gift.hidden = true; content.hidden = false; if (item.finale) celebrate(); }, 1450);
  createDoors();
}

document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", () => dialog.close()));
document.querySelector("[data-close-album]").addEventListener("click", () => albumDialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
albumDialog.addEventListener("click", e => { if (e.target === albumDialog) albumDialog.close(); });

document.querySelector("#albumToggle").addEventListener("click", () => {
  const grid = document.querySelector("#albumGrid");
  const items = surprises.filter(item => opened.has(item.day));
  if (!items.length) grid.innerHTML = '<p class="album-empty">Le sorprese aperte appariranno qui, come pagine di un piccolo album.</p>';
  else grid.replaceChildren(...items.map((item, index) => {
    const b = document.createElement("button"); b.type="button"; b.className="album-card"; b.style.setProperty("--tilt", `${index % 2 ? 1 : -1}deg`);
    b.innerHTML = `<span class="eyebrow">${item.day} DICEMBRE</span><strong>${item.title}</strong>`;
    b.addEventListener("click", () => { albumDialog.close(); openSurprise(item.day); }); return b;
  }));
  albumDialog.showModal();
});

document.querySelector("#soundToggle").addEventListener("click", e => {
  soundOn = !soundOn; e.currentTarget.setAttribute("aria-pressed", String(soundOn));
  e.currentTarget.setAttribute("aria-label", soundOn ? "Disattiva suono" : "Attiva suono");
  e.currentTarget.textContent = soundOn ? "♪" : "♫";
  if (soundOn) playChime(false);
});

function playChime(finale) {
  if (!soundOn) return;
  audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
  const notes = finale ? [523.25,659.25,783.99,1046.5] : [523.25,659.25,783.99];
  notes.forEach((freq,i) => {
    const osc=audioContext.createOscillator(), gain=audioContext.createGain();
    osc.type="sine"; osc.frequency.value=freq; gain.gain.setValueAtTime(.0001,audioContext.currentTime+i*.14);
    gain.gain.exponentialRampToValueAtTime(.09,audioContext.currentTime+i*.14+.02); gain.gain.exponentialRampToValueAtTime(.0001,audioContext.currentTime+i*.14+.65);
    osc.connect(gain).connect(audioContext.destination); osc.start(audioContext.currentTime+i*.14); osc.stop(audioContext.currentTime+i*.14+.7);
  });
}

function updateCountdown() {
  const now = new Date();
  const christmasRome = new Date("2026-12-25T00:00:00+01:00");
  const delta = christmasRome - now;
  const el = document.querySelector("#countdownText");
  if (delta <= 0) { el.textContent = romeParts().year === 2026 ? "Buon Natale, Alessia!" : "Il Natale è nel cuore"; return; }
  const days=Math.floor(delta/86400000), hours=Math.floor(delta%86400000/3600000), mins=Math.floor(delta%3600000/60000);
  el.textContent = `${days}g ${hours}h ${mins}m al Natale`;
}
setInterval(updateCountdown, 30000); updateCountdown();

const canvas=document.querySelector("#snow"), ctx=canvas.getContext("2d"); let flakes=[];
function resizeSnow(){ const dpr=Math.min(devicePixelRatio,2); canvas.width=innerWidth*dpr; canvas.height=innerHeight*dpr; canvas.style.width=innerWidth+"px"; canvas.style.height=innerHeight+"px"; ctx.setTransform(dpr,0,0,dpr,0,0); flakes=Array.from({length:Math.min(70,Math.floor(innerWidth/12))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.8+.5,s:Math.random()*.35+.15,d:Math.random()*.3-.15})); }
function snow(){ ctx.clearRect(0,0,innerWidth,innerHeight); ctx.fillStyle="#fff8e9"; for(const f of flakes){ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill();f.y+=f.s;f.x+=f.d;if(f.y>innerHeight+3){f.y=-3;f.x=Math.random()*innerWidth}} requestAnimationFrame(snow); }
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){addEventListener("resize",resizeSnow);resizeSnow();snow()}
function celebrate(){ for(let i=0;i<flakes.length;i++){ flakes[i].s+=.25; flakes[i].r=Math.min(3,flakes[i].r+1); } }

createDoors();
