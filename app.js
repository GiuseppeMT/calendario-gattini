/*
 * CONTENUTI MODIFICABILI
 * Cambia title e body per personalizzare ogni giorno. Puoi usare \n per andare a capo.
 * Non inserire foto private se il sito viene pubblicato in un repository pubblico.
 */
const surprises = [
  { day: 1, title: "Un cioccolatino e un pensiero", body: "Ti ho preparato un secondo calendario da aprire insieme a quello Kinder. Ogni giorno, mentre ti mangi il cioccolatino, apri anche la casella qui. Dentro ci trovi un piccolo pensiero da parte mia.\n\nMiaoo ♡" },
  { day: 2, title: "Pass per coccoline istantanee", body: "Mostrami questo pass quando vuoi e partono subito le coccoline. Se lo stai leggendo con me accanto, puoi riscattarlo adesso. ♡" },
  { day: 3, title: "3 dicembre", body: "AFRICAAAAAA", photo: "assets/africa-natale.png" },
  { day: 4, title: "Edizione speciale per Alessia", body: "Gattina, oggi sei tu la protagonista di copertina. ♡\n\nTi ho regalato un anno di Vogue in edizione cartacea! Un piccolo appuntamento con la moda, da sfogliare e collezionare per un anno intero.\n\nMiaoo, ti amo!" },
  { day: 5, title: "Un regalo da Spike", body: "Alessia, hai vinto un Brawl Pass! Te lo annuncia Spike in persona. 🌵", photo: "assets/spike-cactus.png", photoAlt: "Spike, il cane, indossa un costume verde da cactus" },
  { day: 6, title: "Una canzone per te", body: "Inquadra il codice da Spotify per ascoltare la canzone che ho scelto per te. ♡", photo: "assets/spotify-4.jpeg", photoAlt: "Codice Spotify della canzone del 6 dicembre" },
  ...Array.from({ length: 17 }, (_, i) => ({ day: i + 7, title: `Sorpresa del ${i + 7} dicembre`, body: "Contenuto provvisorio — sostituisci questo testo con una dedica, una foto, un buono o una piccola attività da fare insieme." })),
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

function openSurprise(day) {
  const item = surprises.find(x => x.day === day);
  if (!item || !isUnlocked(day)) return;
  opened.add(day);
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...opened]));
  document.querySelector("#surpriseKicker").textContent = `GIORNO ${day} · DICEMBRE 2026`;
  document.querySelector("#surpriseTitle").textContent = item.title;
  document.querySelector("#surpriseBody").textContent = item.body;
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
