/* =====================================================
   CUSTOMISE EVERYTHING IN THIS CONFIG BLOCK
   ===================================================== */
const CONFIG = {
  herName: "Stylish (Chinu)",                 // <-- CHANGE: her name
  password: { day: "29", month: "11" }, // <-- birthday DD-MM
  heroPhotos: [1,2,3, 5,6,7, 9, 12,14,15, 16,18, 19],    // <-- which photoXX.jpg appear as hero polaroids
  // Timeline: each "photo" is the file shown on the sticky frame
  milestones: [
    { when: "26-11", title: "Landing on Earth 🌍", story: "The day a beautiful soul arrived in this world.",
      ach: "", cap: "And just like that, the world became a little more beautiful.", photo: "photo17.jpeg" },
    { when: "2019", title: "School Life – SSC 🎓", story: "Successfully completed her SSC journey.",
      ach: "", cap: "The first chapter of dreams, friendships, lessons, and countless memories.", photo: "photo11.jpeg" },
    { when: "2022", title: "Diploma Journey – MVP's RSM Polytechnic 📚", story: "A diploma earned with focus and heart.",
      ach: "Scored an impressive 92.34%", cap: "Hard work, determination, and dedication — proof that dreams are achieved one step at a time.", photo: "photo08.jpeg" },
    { when: "2025", title: "Engineering Journey – Gokhale College 🚀", story: "Another big step toward her dreams.",
      ach: "Scored 9.4 percentile", cap: "Another chapter completed, another milestone achieved. The journey of a strong and determined girl.", photo: "photo04.jpeg" },
      { when: "2026", title: "Programmer Analyst at Cognizant 🚀", story: "Working at Cognizant and living one of her dreams.",
      ach: "A dream come true", cap: "Her hard work brought her to Cognizant, where she is building the future she dreamed of.", photo: "photo13.jpeg" }
  ],
  videos: [
    { src: "video01.mp4", cap: "A moment I never want to forget" },   // <-- captions
    { src: "video02.mp4", cap: "Pure happiness, caught on camera" },
    { src: "video03.mp4", cap: "Little moments, big memories" }
  ],
  // Final letter: one array item = one paragraph
  letter: [
    "Some people enter our lives and become a beautiful part of our story. And you are one of those rare people.",
    "From your little childhood memories to all the achievements you've collected along the way, every chapter has made you the wonderful person you are today.",
    "May this new year of your life bring you endless happiness, beautiful opportunities, good health, success, and everything your heart wishes for.",
    "Never stop smiling, never stop dreaming, and never stop being YOU.",
    "No matter how many birthdays pass, I hope life always gives you reasons to smile.",
    "Happy Birthday buddy Stylish! ❤️",
    "With lots of love,<br>Your Best Friend.",
    "Chikya❤️"
  ]
};
const IMG = "assets/images/", VID = "assets/videos/";
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = id => document.getElementById(id);

/* Inline placeholder shown if a file is missing */
const PLACEHOLDER = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="100%" height="100%" fill="#f6c9d6"/><text x="50%" y="50%" font-size="60" text-anchor="middle" fill="#fff">❤</text></svg>');
const safeImg = (src, alt, lazy = true) => {
  const i = new Image(); i.alt = alt; i.src = src; if (lazy) i.loading = "lazy";
  i.onerror = () => { i.onerror = null; i.src = PLACEHOLDER; }; return i;
};
const pad = n => String(n).padStart(2, "0");

/* ---------- BUILD CONTENT ---------- */
function build() {
  $("herName").textContent = CONFIG.herName;
  // Hero polaroids
  CONFIG.heroPhotos.forEach((n, k) => {
    const d = document.createElement("div"); d.className = "pol";
    d.style.cssText = `--r:${(k % 2 ? 1 : -1) * (2 + k % 4)}deg;--d:${k * .6}s`;
    d.appendChild(safeImg(`${IMG}photo${pad(n)}.jpeg`, `Memory photo ${n}`, k > 2));
    $("polaroids").appendChild(d);
  });
  // Timeline
  CONFIG.milestones.forEach((m, k) => {
    const s = document.createElement("div"); s.className = "ms"; s.dataset.i = k;
    s.innerHTML = `<div class="when">${m.when}</div><h3>${m.title}</h3><p>${m.story}</p>` +
      (m.ach ? `<span class="ach">⭐ ${m.ach}</span>` : "") + `<p class="cap">${m.cap}</p>`;
    $("timeline").appendChild(s);
  });
  // Videos
  CONFIG.videos.forEach(v => {
    const f = document.createElement("figure"); f.className = "vid reveal";
    f.innerHTML = `<video src="${VID + v.src}" muted loop playsinline controls preload="metadata"></video><figcaption>${v.cap}</figcaption>`;
    $("videoGrid").appendChild(f);
  });
  // Letter
  $("letter").innerHTML = CONFIG.letter.map(p => `<p>${p}</p>`).join("");
  $("letter").classList.add("reveal");
}

/* ---------- ENTRY GATE ---------- */
$("gateForm").addEventListener("submit", e => {
  e.preventDefault();
  const dd = $("dd").value.padStart(2, "0"), mm = $("mm").value.padStart(2, "0");
  if (dd === CONFIG.password.day && mm === CONFIG.password.month) enter();
  else { const er = $("gateError"); er.hidden = false; er.classList.remove("shake"); void er.offsetWidth; er.classList.add("shake"); }
});
$("dd").addEventListener("input", e => { if (e.target.value.length === 2) $("mm").focus(); });

function enter() {
  $("gate").classList.add("leave");
  playMusic(); // runs inside the click handler so browsers allow sound
  setTimeout(() => {
    $("gate").hidden = true; $("main").hidden = false; $("controls").hidden = false;
    document.body.classList.remove("locked"); scrollTo(0, 0);
    initScroll(); burst(160); startFx();
  }, 900);
}

/* ---------- MUSIC ---------- */
const song = $("song");
function playMusic() {
  song.play().then(() => { $("tapMusic").hidden = true; setMusicUi(); })
    .catch(() => { $("tapMusic").hidden = false; });
}
function setMusicUi() { $("musicBtn").textContent = song.paused ? "▶" : "♪"; $("musicBtn").setAttribute("aria-label", song.paused ? "Play music" : "Pause music"); }
$("tapMusic").onclick = () => { playMusic(); };
$("musicBtn").onclick = () => { song.paused ? playMusic() : song.pause(); setMusicUi(); };
$("muteBtn").onclick = () => { song.muted = !song.muted; $("muteBtn").textContent = song.muted ? "🔇" : "🔊"; };
$("topBtn").onclick = () => scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
$("replay").onclick = () => { scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); }; // music keeps playing, no restart

/* ---------- SCROLL FEATURES ---------- */
let scrollReady = false, curMs = -1;
function showMilestone(k) {
  if (k === curMs) return; curMs = k;
  const img = $("stickyImg"); img.classList.add("swap");   // cinematic fade + blur + scale
  setTimeout(() => {
    img.onerror = () => { img.onerror = null; img.src = PLACEHOLDER; };
    img.src = IMG + CONFIG.milestones[k].photo; img.alt = CONFIG.milestones[k].title;
    img.classList.remove("swap");
  }, reduced ? 0 : 350);
}
function initScroll() {
  if (scrollReady) return; scrollReady = true;
  const mss = [...document.querySelectorAll(".ms")];
  showMilestone(0); mss[0].classList.add("active");
  // Active milestone = the one crossing the middle band of the screen
  const msIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    mss.forEach(m => m.classList.toggle("active", m === e.target));
    showMilestone(+e.target.dataset.i);
  }), { rootMargin: "-45% 0px -45% 0px" });
  mss.forEach(m => msIO.observe(m));

  // Progress line fill (one rAF-throttled passive listener)
  const tl = $("timeline"), fill = $("lineFill"); let tick = false;
  const upd = () => {
    const r = tl.getBoundingClientRect(), mid = innerHeight * .5;
    fill.style.height = Math.max(0, Math.min(1, (mid - r.top) / r.height)) * 100 + "%"; tick = false;
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
  upd();

  // Videos: play only the most visible one, pause the rest
  const vids = [...document.querySelectorAll("video")], ratios = new Map();
  const vIO = new IntersectionObserver(es => {
    es.forEach(e => ratios.set(e.target, e.isIntersecting ? e.intersectionRatio : 0));
    let best = null, max = .5;
    ratios.forEach((r, v) => { if (r > max) { max = r; best = v; } });
    vids.forEach(v => { if (v === best) v.play().catch(() => {}); else v.pause(); });
  }, { threshold: [0, .25, .5, .75, 1] });
  vids.forEach(v => vIO.observe(v));

  // Reveal on scroll; finale triggers confetti + hearts
  const rIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    if (e.target.id === "letter") { burst(140); hearts(30); }
  }), { threshold: .25 });
  document.querySelectorAll(".reveal").forEach(el => rIO.observe(el));
}

/* ---------- CELEBRATION EFFECTS (single canvas, capped particles) ---------- */
const cv = $("fx"), ctx = cv.getContext("2d");
let P = [], running = false, ambient = false, W, H;
const resize = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
addEventListener("resize", resize); resize();
const rnd = (a, b) => a + Math.random() * (b - a);
const COL = ["#e48aa6", "#cdbdea", "#ffd3bd", "#d6a94f", "#f6c9d6"];
function spawn(kind, x, y, vx, vy) {
  if (P.length > 220) return;
  P.push({ kind, x: x ?? rnd(0, W), y: y ?? -20, vx: vx ?? rnd(-.4, .4), vy: vy ?? rnd(.6, 1.6),
    s: rnd(10, 22), r: rnd(0, 6), vr: rnd(-.04, .04), life: 1, c: COL[Math.random() * 5 | 0], g: 0 });
}
function burst(n) { // confetti + golden particles from top centre
  for (let i = 0; i < n; i++) {
    const gold = i % 4 === 0, a = rnd(-Math.PI, 0);
    const k = gold ? "gold" : "confetti", sp = rnd(3, 9);
    spawn(k, W / 2, H * .35, Math.cos(a) * sp, Math.sin(a) * sp);
    P[P.length - 1] && (P[P.length - 1].g = .12, P[P.length - 1].s = gold ? 3 : rnd(6, 10));
  }
}
function hearts(n) { for (let i = 0; i < n; i++) spawn("heart", rnd(0, W), H + 20, rnd(-.3, .3), rnd(-1.8, -.8)); }
function draw() {
  ctx.clearRect(0, 0, W, H);
  P = P.filter(p => p.y < H + 40 && p.y > -60 && p.life > 0);
  for (const p of P) {
    p.vy += p.g; p.x += p.vx + Math.sin(p.y / 40) * .3; p.y += p.vy; p.r += p.vr;
    if (p.g) { p.vx *= .985; p.life -= .004; }
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = Math.max(p.life, 0);
    if (p.kind === "confetti") { ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); }
    else if (p.kind === "gold") { ctx.fillStyle = "#d6a94f"; ctx.beginPath(); ctx.arc(0, 0, p.s, 0, 7); ctx.fill(); }
    else { ctx.font = p.s * 1.4 + "px serif"; ctx.textAlign = "center"; ctx.fillText({ heart: "❤", petal: "🌸", star: "✨" }[p.kind], 0, 0); }
    ctx.restore();
  }
  requestAnimationFrame(draw);
}
function startFx() {
  if (ambient || reduced) return; ambient = true;
  if (!running) { running = true; draw(); }
  // Gentle ambient trickle of hearts, petals and stars
  setInterval(() => {
    if (document.hidden) return;
    const k = ["heart", "petal", "star", "petal"][Math.random() * 4 | 0];
    k === "heart" ? hearts(1) : spawn(k);
  }, 700);
  setInterval(() => { if (!document.hidden) burst(18); }, 14000); // occasional golden burst
}
// Gate background sparkles (before main page)
if (!reduced) { running = true; draw();
  setInterval(() => { if (!document.hidden && !$("gate").hidden) { spawn(["star", "heart"][Math.random() * 2 | 0]); } }, 600); }

build();
