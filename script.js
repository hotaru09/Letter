/* =========================================================
   ✏️  EDIT BAGIAN INI SAJA UNTUK MENGUBAH ISI WEBSITE
   ========================================================= */
const CONFIG = {
  namaKamu: "Albirra Fahmiansyah",
  namaPacar: "Dea Zahra",
  tanggalJadian: "2022-12-03",      // format: TAHUN-BULAN-TANGGAL
  subjudul: "Setiap hari bersamamu adalah hadiah terindah.",

  // Perjalanan / timeline
  momen: [
    { tanggal: "2022-10-22", emoji: "👀", judul: "Pertama Bertemu", ringkas: "Hari ketika ga sengaja ketemu.", cerita: "Aku masih ingat hari itu. Aku nggak tahu kalau pertemuan sederhana itu akan jadi awal dari cerita terindah dalam hidupku." },
    { tanggal: "2022-12-03", emoji: "💍", judul: "Resmi Jadian", ringkas: "Hari paling berani dan paling bahagia.", cerita: "Hari di mana kita memutuskan untuk berjalan bersama. Deg-degan, malu-malu, tapi aku nggak pernah menyesal sedikit pun." },
    { tanggal: "2022-12-03", emoji: "🍜", judul: "Kencan Pertama yang Seru", ringkas: "Makan bareng (gacoan) dan ketawa tanpa henti.", cerita: "Tempatnya sederhana, tapi bersamamu semuanya terasa istimewa. Aku jadi tahu, aku nyaman banget sama kamu." },
    { tanggal: "2023-02-11", emoji: "🌅", judul: "Liburan Bersama", ringkas: "Meikarta, angin malam, dan kamu di sampingku.", cerita: "Perjalanan itu membuatku sadar bahwa tujuan terbaik bukan tempatnya, tapi dengan siapa aku pergi." },
    { tanggal: "2023-12-03", emoji: "🎂", judul: "Anniversary Pertama", ringkas: "Setahun bersama.", cerita: "Satu tahun yang penuh tawa, sedikit drama, dan banyak pelajaran. Terima kasih sudah bertahan denganku." },
    { tanggal: "2026-12-03", emoji: "🏡", judul: "Mimpi Masa Depan", ringkas: "Kita mulai menata rencana bersama.", cerita: "Ngobrolin masa depan bareng kamu bikin aku yakin, kamu adalah rumah tempatku pulang." }
  ],

  // Galeri. Taruh foto di folder "foto" lalu isi nama file-nya.
  // Jika file tidak ada, otomatis tampil kotak warna dengan emoji.
  galeri: [
    { src: "foto/1.jpg", emoji: "🥰", kategori: "Kita", caption: "Senyum favoritku" },
    { src: "foto/2.jpg", emoji: "🌸", kategori: "Jalan-jalan", caption: "Hari yang cerah" },
    { src: "foto/3.jpg", emoji: "🍰", kategori: "Kuliner", caption: "Makan enak bareng" },
    { src: "foto/4.jpg", emoji: "🌅", kategori: "Jalan-jalan", caption: "Sunset bersamamu" },
    { src: "foto/5.jpg", emoji: "🎬", kategori: "Kita", caption: "Nonton film" },
    { src: "foto/6.jpg", emoji: "☕", kategori: "Kuliner", caption: "Ngopi santai" },
    { src: "foto/7.jpg", emoji: "🎁", kategori: "Kita", caption: "Hadiah kecil" },
    { src: "foto/8.jpg", emoji: "🌙", kategori: "Jalan-jalan", caption: "Malam yang tenang" }
  ],

  surat: {
    judul: "Dear Dea, Sayangku",
    isi: "Hai sayang,\n\nTerima kasih sudah hadir dan mewarnai hari-hariku. Kamu sabar saat aku keras kepala, tertawa saat aku receh, dan tetap tinggal saat aku nggak sempurna.\n\nAku nggak janji hidup kita selalu mulus, tapi aku janji akan selalu berusaha jadi yang terbaik buat kamu.\n\nSemoga kita terus tumbuh bersama, sampai nanti.",
    tanda: "Mas Albi ❤"
  },

  alasan: [
    "Senyummu bisa memperbaiki hari terburukku.",
    "Kamu mendengarkan, bahkan saat aku cuma curhat hal sepele.",
    "Tawamu adalah suara favoritku.",
    "Kamu bikin aku jadi versi terbaik diriku.",
    "Bersamamu, diam pun terasa nyaman.",
    "Kamu peduli dengan cara-cara kecil yang manis.",
    "Kamu sabar menghadapi sifat jelekku.",
    "Kamu adalah rumah tempatku pulang.",
    "Caramu menyemangatiku nggak pernah berubah.",
    "Karena kamu adalah kamu. Itu sudah lebih dari cukup."
  ]
};
/* ========================= END CONFIG ========================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const pad = n => String(n).padStart(2, "0");
const fmtDate = d => new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
const safeGet = (k, f) => { try { const v = localStorage.getItem(k); return v === null ? f : v; } catch { return f; } };
const safeSet = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2400);
}

/* ---------- Isi teks dasar ---------- */
const names = `${CONFIG.namaKamu} & ${CONFIG.namaPacar}`;
$("#logo-names").textContent = names;
$("#hero-names").textContent = names;
$("#hero-sub").textContent = CONFIG.subjudul;
$("#footer-name").textContent = CONFIG.namaPacar;
document.title = `${names} 💖`;
$("#since-text").textContent = `Sejak ${fmtDate(CONFIG.tanggalJadian)}`;

/* ---------- Tema ---------- */
function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  $("#theme-btn").textContent = t === "dark" ? "☀️" : "🌙";
}
applyTheme(safeGet("theme", window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
$("#theme-btn").addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next); safeSet("theme", next);
});

/* ---------- Menu mobile ---------- */
const burger = $("#burger"), menu = $("#nav-menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
  burger.textContent = open ? "✕" : "☰";
});
$$("#nav-menu a").forEach(a => a.addEventListener("click", () => {
  menu.classList.remove("open"); burger.textContent = "☰"; burger.setAttribute("aria-expanded", false);
}));

/* Active link saat scroll */
const sections = $$("section[id]");
const navObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      $$("#nav-menu a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => navObs.observe(s));

/* ---------- Musik (backsound otomatis) ---------- */
const bgm = $("#bgm"), musicBtn = $("#music-btn"), intro = $("#intro");
const MUSIC_VOLUME = 0.6;   // 0 sampai 1, ubah sesuai selera
const MUSIC_MISSING = "File musik tidak ditemukan. Pastikan file mp3 satu folder dengan index.html 🎶";
bgm.volume = 0;
$("#intro-title").textContent = `Untuk ${CONFIG.namaPacar} 💖`;

let fadeTimer = null;
function fadeTo(target, ms = 2500) {
  clearInterval(fadeTimer);
  const from = bgm.volume, steps = 25; let i = 0;
  fadeTimer = setInterval(() => {
    i++; bgm.volume = Math.min(1, Math.max(0, from + (target - from) * i / steps));
    if (i >= steps) clearInterval(fadeTimer);
  }, ms / steps);
}
/* Mengembalikan "ok", "blocked" (diblokir browser) atau "missing" (file tidak ada) */
async function playMusic() {
  try { await bgm.play(); fadeTo(MUSIC_VOLUME); return "ok"; }
  catch (err) { return err && err.name === "NotAllowedError" ? "blocked" : "missing"; }
}
bgm.addEventListener("play", () => musicBtn.classList.add("playing"));
bgm.addEventListener("pause", () => musicBtn.classList.remove("playing"));

musicBtn.addEventListener("click", async () => {
  if (bgm.paused) {
    const r = await playMusic();
    if (r === "missing") toast(MUSIC_MISSING);
  } else { bgm.pause(); }
});

function openIntro() {
  intro.classList.add("show"); intro.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  $("#intro-open").focus();
}
function closeIntro() {
  intro.classList.add("hide"); intro.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  setTimeout(() => intro.classList.remove("show", "hide"), 650);
}
$("#intro-open").addEventListener("click", async () => {
  closeIntro();
  const r = await playMusic();
  if (r === "missing") toast(MUSIC_MISSING);
  window.scrollTo(0, 0);
  setTimeout(() => burstHearts(40), 300);
});

/* Coba putar otomatis saat halaman dibuka; jika diblokir, tampilkan layar pembuka */
(async () => {
  const r = await playMusic();
  if (r === "blocked") openIntro();
  else if (r === "missing") toast(MUSIC_MISSING);
})();

/* ---------- Counter ---------- */
const start = new Date(CONFIG.tanggalJadian + "T00:00:00");
function updateCounter() {
  const now = new Date();
  let y = now.getFullYear() - start.getFullYear();
  let m = now.getMonth() - start.getMonth();
  let d = now.getDate() - start.getDate();
  if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
  if (m < 0) { y--; m += 12; }
  if (y < 0) { y = m = d = 0; }
  $("#c-years").textContent = y;
  $("#c-months").textContent = m;
  $("#c-days").textContent = d;
  $("#c-hours").textContent = pad(now.getHours());
  $("#c-minutes").textContent = pad(now.getMinutes());
  $("#c-seconds").textContent = pad(now.getSeconds());
  const total = Math.max(0, Math.floor((now - start) / 86400000));
  $("#total-days").textContent = total.toLocaleString("id-ID");

  let next = new Date(now.getFullYear(), start.getMonth(), start.getDate());
  if (next < new Date(now.getFullYear(), now.getMonth(), now.getDate())) next.setFullYear(next.getFullYear() + 1);
  const left = Math.round((next - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
  $("#next-anniv").textContent = left === 0 ? "🎉 Selamat anniversary hari ini! 🎉" : `${left} hari lagi menuju anniversary berikutnya 🎂`;
}
updateCounter(); setInterval(updateCounter, 1000);

/* ---------- Modal ---------- */
const modal = $("#modal");
function openModal(m) {
  $("#modal-emoji").textContent = m.emoji;
  $("#modal-title").textContent = m.judul;
  $("#modal-date").textContent = fmtDate(m.tanggal);
  $("#modal-text").textContent = m.cerita;
  modal.classList.add("show"); modal.setAttribute("aria-hidden", "false");
}
function closeModal() { modal.classList.remove("show"); modal.setAttribute("aria-hidden", "true"); }
$("#modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });

/* ---------- Timeline ---------- */
const tl = $("#timeline-list");
[...CONFIG.momen].sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal)).forEach(m => {
  const item = document.createElement("div");
  item.className = "tl-item reveal";
  item.innerHTML = `<div class="tl-dot">${m.emoji}</div>
    <button class="tl-card" type="button"><time>${fmtDate(m.tanggal)}</time><h3></h3><p></p></button>`;
  $("h3", item).textContent = m.judul;
  $("p", item).textContent = m.ringkas;
  $(".tl-card", item).addEventListener("click", () => openModal(m));
  tl.appendChild(item);
});

/* ---------- Galeri + filter + lightbox ---------- */
const gradients = [
  "linear-gradient(135deg,#ff9a9e,#fad0c4)", "linear-gradient(135deg,#a18cd1,#fbc2eb)",
  "linear-gradient(135deg,#f6d365,#fda085)", "linear-gradient(135deg,#ff6a88,#ff99ac)",
  "linear-gradient(135deg,#84fab0,#8fd3f4)", "linear-gradient(135deg,#fccb90,#d57eeb)"
];
let galleryView = [...CONFIG.galeri.keys()];
let lbIndex = 0;

function photoNode(p, i, big = false) {
  const wrap = document.createElement(big ? "div" : "button");
  if (!big) wrap.type = "button";
  wrap.style.background = gradients[i % gradients.length];
  wrap.textContent = p.emoji;
  const img = new Image();
  img.alt = p.caption; img.loading = "lazy";
  img.onload = () => { wrap.textContent = ""; wrap.appendChild(img); if (!big) addCap(); };
  img.src = p.src;
  function addCap() { if (!big) { const c = document.createElement("span"); c.className = "cap"; c.textContent = p.caption; wrap.appendChild(c); } }
  if (!big) {
    wrap.className = "photo";
    const c = document.createElement("span"); c.className = "cap"; c.textContent = p.caption; wrap.appendChild(c);
  }
  return wrap;
}

function renderGallery(cat = "Semua") {
  const grid = $("#gallery-grid"); grid.innerHTML = "";
  galleryView = CONFIG.galeri.map((p, i) => i).filter(i => cat === "Semua" || CONFIG.galeri[i].kategori === cat);
  galleryView.forEach((idx, pos) => {
    const node = photoNode(CONFIG.galeri[idx], idx);
    node.classList.add("reveal", "visible");
    node.addEventListener("click", () => openLightbox(pos));
    grid.appendChild(node);
  });
}
const cats = ["Semua", ...new Set(CONFIG.galeri.map(p => p.kategori))];
cats.forEach((c, i) => {
  const b = document.createElement("button");
  b.className = "chip" + (i === 0 ? " active" : ""); b.textContent = c; b.type = "button";
  b.addEventListener("click", () => {
    $$(".chip").forEach(x => x.classList.remove("active")); b.classList.add("active"); renderGallery(c);
  });
  $("#gallery-filters").appendChild(b);
});
renderGallery();

const lb = $("#lightbox");
function showLb() {
  const idx = galleryView[lbIndex], p = CONFIG.galeri[idx];
  const box = $("#lb-img"); box.innerHTML = ""; box.style.background = gradients[idx % gradients.length]; box.textContent = p.emoji;
  const img = new Image(); img.alt = p.caption;
  img.onload = () => { box.textContent = ""; box.appendChild(img); };
  img.src = p.src;
  $("#lb-caption").textContent = `${p.caption} (${lbIndex + 1}/${galleryView.length})`;
}
function openLightbox(pos) { lbIndex = pos; showLb(); lb.classList.add("show"); lb.setAttribute("aria-hidden", "false"); }
function closeLb() { lb.classList.remove("show"); lb.setAttribute("aria-hidden", "true"); }
function stepLb(n) { lbIndex = (lbIndex + n + galleryView.length) % galleryView.length; showLb(); }
$("#lb-close").addEventListener("click", closeLb);
$("#lb-prev").addEventListener("click", () => stepLb(-1));
$("#lb-next").addEventListener("click", () => stepLb(1));
lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
let touchX = null;
lb.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) stepLb(dx < 0 ? 1 : -1);
  touchX = null;
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeLb(); closeModal(); }
  if (lb.classList.contains("show")) {
    if (e.key === "ArrowLeft") stepLb(-1);
    if (e.key === "ArrowRight") stepLb(1);
  }
});

/* ---------- Game Memori ---------- */
const symbols = ["💖", "🌹", "🍫", "🧸", "💍", "🌙", "🎁", "🦋"];
let first = null, lock = false, moves = 0, matched = 0, seconds = 0, timer = null;
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function bestText() { const b = safeGet("memBest", ""); $("#g-best").textContent = b ? b + " langkah" : "-"; }
function newGame() {
  clearInterval(timer); timer = null;
  first = null; lock = false; moves = 0; matched = 0; seconds = 0;
  $("#g-moves").textContent = 0; $("#g-time").textContent = 0; $("#game-msg").textContent = "";
  const grid = $("#memory-grid"); grid.innerHTML = "";
  shuffle([...symbols, ...symbols]).forEach(s => {
    const c = document.createElement("button");
    c.type = "button"; c.className = "mcard"; c.dataset.s = s; c.setAttribute("aria-label", "Kartu");
    c.innerHTML = `<div class="mcard-inner"><div class="mface mfront">?</div><div class="mface mback">${s}</div></div>`;
    c.addEventListener("click", () => flip(c));
    grid.appendChild(c);
  });
  bestText();
}
function flip(c) {
  if (lock || c.classList.contains("flipped") || c.classList.contains("matched")) return;
  if (!timer) timer = setInterval(() => { seconds++; $("#g-time").textContent = seconds; }, 1000);
  c.classList.add("flipped");
  if (!first) { first = c; return; }
  moves++; $("#g-moves").textContent = moves;
  if (first.dataset.s === c.dataset.s) {
    first.classList.add("matched"); c.classList.add("matched");
    first.classList.remove("flipped"); c.classList.remove("flipped");
    first = null; matched++;
    if (matched === symbols.length) win();
  } else {
    lock = true;
    setTimeout(() => { first.classList.remove("flipped"); c.classList.remove("flipped"); first = null; lock = false; }, 800);
  }
}
function win() {
  clearInterval(timer); timer = null;
  const best = parseInt(safeGet("memBest", "0"), 10);
  let msg = `Hore! Selesai dalam ${moves} langkah dan ${seconds} detik 💕`;
  if (!best || moves < best) { safeSet("memBest", moves); msg += " 🏆 Rekor baru!"; }
  $("#game-msg").textContent = msg; bestText(); burstHearts(30);
}
$("#g-reset").addEventListener("click", newGame);
newGame();

/* ---------- Surat ---------- */
$("#letter-title").textContent = CONFIG.surat.judul;
$("#letter-sign").textContent = CONFIG.surat.tanda;
const env = $("#envelope"); let typed = false, typing = null;
function toggleLetter() {
  const open = env.classList.toggle("open");
  if (open && !typed) {
    typed = true; const full = CONFIG.surat.isi, p = $("#letter-text"); let i = 0;
    typing = setInterval(() => { p.textContent = full.slice(0, ++i); if (i >= full.length) clearInterval(typing); }, 28);
  }
}
env.addEventListener("click", toggleLetter);
env.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleLetter(); } });

/* ---------- Alasan ---------- */
let reasonOrder = shuffle([...CONFIG.alasan.keys()]), reasonPos = -1;
$("#reason-total").textContent = CONFIG.alasan.length;
$("#reason-btn").addEventListener("click", () => {
  reasonPos = (reasonPos + 1) % reasonOrder.length;
  if (reasonPos === 0 && $("#reason-idx").textContent !== "0") reasonOrder = shuffle(reasonOrder);
  const card = $(".reason-card");
  $("#reason-text").textContent = `"${CONFIG.alasan[reasonOrder[reasonPos]]}"`;
  $("#reason-idx").textContent = reasonPos + 1;
  card.classList.remove("swap"); void card.offsetWidth; card.classList.add("swap");
});
$("#surprise-btn").addEventListener("click", () => { burstHearts(60); toast(`${CONFIG.namaKamu} sayang ${CONFIG.namaPacar} banget! 💖`); });

/* ---------- Tombol kirim cinta ---------- */
let love = parseInt(safeGet("loveCount", "0"), 10) || 0;
$("#love-count").textContent = love;
$("#love-btn").addEventListener("click", e => {
  love++; safeSet("loveCount", love); $("#love-count").textContent = love;
  const r = e.currentTarget.getBoundingClientRect();
  burstHearts(12, r.left + r.width / 2, r.top + r.height / 2);
  if (love % 10 === 0) toast(`Sudah ${love} cinta terkirim 💌`);
});

/* ---------- Catatan (localStorage) ---------- */
let notes = [];
try { notes = JSON.parse(safeGet("notes", "[]")) || []; } catch { notes = []; }
function renderNotes() {
  const ul = $("#note-list"); ul.innerHTML = "";
  notes.forEach((n, i) => {
    const li = document.createElement("li");
    const span = document.createElement("span"); span.textContent = "💗 " + n;
    const b = document.createElement("button"); b.textContent = "🗑"; b.setAttribute("aria-label", "Hapus catatan");
    b.addEventListener("click", () => { notes.splice(i, 1); safeSet("notes", JSON.stringify(notes)); renderNotes(); });
    li.append(span, b); ul.appendChild(li);
  });
}
$("#note-form").addEventListener("submit", e => {
  e.preventDefault();
  const v = $("#note-input").value.trim(); if (!v) return;
  notes.unshift(v); safeSet("notes", JSON.stringify(notes)); $("#note-input").value = ""; renderNotes(); toast("Pesan tersimpan 💾");
});
renderNotes();

/* ---------- Reveal on scroll ---------- */
const revObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); revObs.unobserve(e.target); } }), { threshold: .12 });
$$(".reveal").forEach(el => revObs.observe(el));

/* ---------- Hati melayang (canvas) ---------- */
const canvas = $("#hearts-canvas"), ctx = canvas.getContext("2d");
let W, H, parts = [];
function resize() { const dpr = window.devicePixelRatio || 1; W = innerWidth; H = innerHeight; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
addEventListener("resize", resize); resize();
const emojis = ["💖", "💕", "💗", "🌸", "✨"];
function spawn(x, y, burst = false) {
  parts.push({
    x: x ?? Math.random() * W, y: y ?? H + 20,
    s: burst ? 14 + Math.random() * 16 : 10 + Math.random() * 18,
    vx: burst ? (Math.random() - .5) * 6 : (Math.random() - .5) * .6,
    vy: burst ? -2 - Math.random() * 5 : -(.4 + Math.random() * 1),
    a: 1, e: emojis[Math.floor(Math.random() * emojis.length)], burst, w: Math.random() * 6
  });
}
function burstHearts(n, x = W / 2, y = H / 2) { for (let i = 0; i < n; i++) spawn(x, y, true); }
let tick = 0;
function loop() {
  ctx.clearRect(0, 0, W, H);
  if (++tick % 40 === 0 && parts.length < 40) spawn();
  parts = parts.filter(p => p.a > 0 && p.y > -40);
  parts.forEach(p => {
    p.x += p.vx + Math.sin((p.w += .02)) * .4; p.y += p.vy;
    if (p.burst) { p.vy += .09; p.a -= .008; } else if (p.y < H * .2) p.a -= .01;
    ctx.globalAlpha = Math.max(0, p.a) * (p.burst ? 1 : .55);
    ctx.font = p.s + "px serif"; ctx.fillText(p.e, p.x, p.y);
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(loop);
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) loop();

/* Klik / ketuk di hero memunculkan hati */
$("#home").addEventListener("click", e => { if (!e.target.closest("a,button")) burstHearts(6, e.clientX, e.clientY); });

/* =========================================================
   ⏰ ALARM HARI JADIAN
   ========================================================= */
(function () {
  const jget = (k, f) => { try { const v = JSON.parse(safeGet(k, "null")); return v === null ? f : v; } catch { return f; } };
  const jset = (k, v) => safeSet(k, JSON.stringify(v));
  const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

  let defaultTime = safeGet("alarmTime", "07:00");
  let custom = jget("alarmsCustom", []); if (!Array.isArray(custom)) custom = [];
  let enabledMap = jget("alarmEnabled", {});
  let ack = jget("alarmAck", {});
  let snooze = jget("alarmSnooze", {});
  const save = () => { jset("alarmsCustom", custom); jset("alarmEnabled", enabledMap); jset("alarmAck", ack); jset("alarmSnooze", snooze); };

  /* ----- Daftar alarm ----- */
  function autoAlarms() {
    const list = [{ id: "auto-monthly", type: "auto", kind: "monthly", emoji: "💕", label: "Anniversary bulanan", date: CONFIG.tanggalJadian, time: defaultTime, repeat: "monthly" }];
    [100, 200, 300, 500, 1000, 1500, 2000].forEach(n => {
      const d = new Date(start); d.setDate(d.getDate() + n);
      list.push({ id: "auto-day-" + n, type: "auto", kind: "day", n, emoji: "🎯", label: `Hari ke-${n} bersama`, date: ymd(d), time: defaultTime, repeat: "none" });
    });
    return list;
  }
  const allAlarms = () => [...autoAlarms(), ...custom.map(c => ({ ...c, type: "custom", emoji: c.emoji || "⏰" }))];
  const isOn = a => enabledMap[a.id] !== false;

  /* ----- Hitung kemunculan sebelumnya / berikutnya ----- */
  function occ(a, now) {
    const [Y, M, D] = a.date.split("-").map(Number);
    const [h, mi] = a.time.split(":").map(Number);
    const base = new Date(Y, M - 1, D, h, mi);
    if (a.repeat === "none") return { prev: base <= now ? base : null, next: base > now ? base : null };
    const mk = a.repeat === "monthly"
      ? i => { const y = Math.floor(i / 12), m = ((i % 12) + 12) % 12; const dim = new Date(y, m + 1, 0).getDate(); return new Date(y, m, Math.min(D, dim), h, mi); }
      : i => { const dim = new Date(i, M, 0).getDate(); return new Date(i, M - 1, Math.min(D, dim), h, mi); };
    let i = a.repeat === "monthly" ? now.getFullYear() * 12 + now.getMonth() : now.getFullYear();
    while (mk(i) > now) i--;
    let prev = mk(i), next = mk(i + 1);
    if (prev < base) prev = null;
    if (next < base) next = base;
    return { prev, next };
  }

  const monthsFor = (a, when) => { const [Y, M] = a.date.split("-").map(Number); return when.getFullYear() * 12 + when.getMonth() - (Y * 12 + M - 1); };
  function titleFor(a, when) {
    if (a.kind === "monthly") {
      const n = monthsFor(a, when);
      if (n <= 0) return "Hari jadian kita 💖";
      return n % 12 === 0 ? `Anniversary ke-${n / 12} tahun 🎉` : `Bulan ke-${n} bersama 💕`;
    }
    return a.label;
  }
  function messageFor(a, when) {
    if (a.kind === "monthly") {
      const n = monthsFor(a, when);
      if (n > 0 && n % 12 === 0) return `Selamat anniversary! Terima kasih sudah bersama selama ${n / 12} tahun. ${CONFIG.namaKamu} sayang ${CONFIG.namaPacar} ❤`;
      return `Selamat hari jadian! Satu bulan lagi yang indah bersamamu 💕`;
    }
    if (a.kind === "day") return `Hari ini tepat ${a.n} hari kita bersama. Terima kasih sudah bertahan 🎉`;
    if (a.kind === "test") return "Ini hanya tes. Alarm hari jadian kita akan berbunyi seperti ini 💖";
    return `Waktunya: ${a.label}`;
  }
  const fmtWhen = d => d.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) + ` • ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  function fmtLeft(ms) {
    const s = Math.floor(ms / 1000), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
    if (d > 0) return `${d} hari ${h} jam ${m} menit`;
    if (h > 0) return `${h} jam ${m} menit`;
    return `${m} menit ${sec} detik`;
  }

  /* ----- Render daftar ----- */
  function renderList() {
    const ul = $("#alarm-list"); ul.innerHTML = "";
    const now = new Date();
    const items = allAlarms().map(a => ({ a, o: occ(a, now) }));
    items.sort((x, y) => (x.o.next ? x.o.next.getTime() : Infinity) - (y.o.next ? y.o.next.getTime() : Infinity));
    items.forEach(({ a, o }) => {
      const when = o.next || o.prev;
      const li = document.createElement("li");
      li.className = "alarm-item" + (o.next ? "" : " past") + (isOn(a) ? "" : " off");
      if (o.next) li.dataset.t = o.next.getTime();

      const em = document.createElement("span"); em.className = "ai-emoji"; em.textContent = a.emoji;
      const info = document.createElement("div"); info.className = "ai-info";
      const t = document.createElement("strong"); t.className = "ai-title"; t.textContent = titleFor(a, when);
      const w = document.createElement("small"); w.className = "ai-when";
      w.textContent = fmtWhen(when) + (a.repeat === "monthly" && a.type === "custom" ? " • tiap bulan" : a.repeat === "yearly" ? " • tiap tahun" : "");
      const cd = document.createElement("small"); cd.className = "ai-cd"; cd.textContent = o.next ? "" : "Sudah lewat ✔";
      info.append(t, w, cd);

      const act = document.createElement("div"); act.className = "ai-actions";
      if (a.type === "custom") {
        const del = document.createElement("button");
        del.type = "button"; del.className = "ai-del"; del.textContent = "🗑"; del.setAttribute("aria-label", "Hapus alarm");
        del.addEventListener("click", () => {
          custom = custom.filter(c => c.id !== a.id);
          delete enabledMap[a.id]; delete ack[a.id]; delete snooze[a.id];
          save(); renderList(); tick(); toast("Alarm dihapus 🗑");
        });
        act.appendChild(del);
      }
      const sw = document.createElement("label"); sw.className = "switch";
      const input = document.createElement("input"); input.type = "checkbox"; input.checked = isOn(a);
      input.setAttribute("aria-label", "Aktifkan alarm " + titleFor(a, when));
      const sl = document.createElement("span"); sl.className = "slider";
      input.addEventListener("change", () => {
        enabledMap[a.id] = input.checked;
        if (input.checked) ack[a.id] = Date.now(); else delete snooze[a.id];
        save(); li.classList.toggle("off", !input.checked); tick();
        toast(input.checked ? "Alarm aktif ⏰" : "Alarm dinonaktifkan");
      });
      sw.append(input, sl); act.appendChild(sw);

      li.append(em, info, act); ul.appendChild(li);
    });
    updateTexts();
  }

  function updateTexts() {
    const now = Date.now(); let rerender = false;
    $$("#alarm-list .alarm-item").forEach(li => {
      if (!li.dataset.t) return;
      const left = +li.dataset.t - now;
      $(".ai-cd", li).textContent = left <= 0 ? "Sekarang! 🎉" : "⏳ " + fmtLeft(left) + " lagi";
      if (left < -1500) rerender = true;
    });
    if (rerender) { renderList(); return; }
    updateNext(new Date());
  }

  function updateNext(now) {
    let best = null;
    allAlarms().forEach(a => {
      if (!isOn(a)) return;
      const o = occ(a, now);
      if (o.next && (!best || o.next < best.t)) best = { a, t: o.next };
    });
    if (!best) {
      $("#an-title").textContent = "Belum ada alarm aktif";
      $("#an-date").textContent = "Aktifkan salah satu alarm di bawah ✨";
      ["d", "h", "m", "s"].forEach(k => $("#an-" + k).textContent = "0");
      return;
    }
    const left = Math.max(0, best.t - now), s = Math.floor(left / 1000);
    $("#an-title").textContent = titleFor(best.a, best.t);
    $("#an-date").textContent = fmtWhen(best.t);
    $("#an-d").textContent = Math.floor(s / 86400);
    $("#an-h").textContent = pad(Math.floor(s % 86400 / 3600));
    $("#an-m").textContent = pad(Math.floor(s % 3600 / 60));
    $("#an-s").textContent = pad(s % 60);
  }

  /* ----- Suara alarm (WebAudio) ----- */
  let actx = null, ringTimer = null;
  function ensureAudio() {
    try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === "suspended") actx.resume(); } catch {}
  }
  ["pointerdown", "keydown"].forEach(ev => document.addEventListener(ev, ensureAudio, { once: true }));
  function beep(freq, t0, dur) {
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.25, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(actx.destination); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function melody() {
    if (!actx || actx.state !== "running") return;
    const t = actx.currentTime;
    [784, 988, 1175, 988].forEach((f, i) => beep(f, t + i * 0.18, 0.16));
  }
  function startRing() {
    ensureAudio(); melody();
    clearInterval(ringTimer);
    ringTimer = setInterval(() => { melody(); if (navigator.vibrate) navigator.vibrate([200, 100, 200]); }, 1400);
  }
  function stopRing() { clearInterval(ringTimer); ringTimer = null; if (navigator.vibrate) navigator.vibrate(0); }

  /* ----- Antrian alarm berbunyi ----- */
  const ringModal = $("#ring-modal");
  const ringQueue = []; let current = null;
  function queueRing(a, when, missed) { ringQueue.push({ a, when, missed }); if (!current) showNext(); }
  function showNext() {
    current = ringQueue.shift();
    if (!current) return;
    const { a, when, missed } = current;
    const title = titleFor(a, when), msg = messageFor(a, when);
    $("#ring-emoji").textContent = a.emoji || "⏰";
    $("#ring-title").textContent = title;
    $("#ring-text").textContent = msg;
    $("#ring-note").textContent = missed ? `Alarm ini dijadwalkan pukul ${pad(when.getHours())}:${pad(when.getMinutes())} (terlewat saat halaman tidak aktif).` : "";
    $("#ring-snooze").hidden = a.kind === "test";
    ringModal.classList.add("show"); ringModal.setAttribute("aria-hidden", "false");
    $("#ring-stop").focus();
    startRing(); burstHearts(30);
    if ("Notification" in window && Notification.permission === "granted") { try { new Notification(title, { body: msg }); } catch {} }
  }
  function dismissRing() {
    stopRing();
    ringModal.classList.remove("show"); ringModal.setAttribute("aria-hidden", "true");
    current = null; setTimeout(showNext, 300);
  }
  $("#ring-stop").addEventListener("click", dismissRing);
  $("#ring-snooze").addEventListener("click", () => {
    if (current) { snooze[current.a.id] = Date.now() + 5 * 60000; save(); toast("Ditunda 5 menit 😴"); }
    dismissRing();
  });

  /* ----- Pengecekan tiap detik ----- */
  function checkAlarms() {
    const now = new Date(); let changed = false;
    allAlarms().forEach(a => {
      if (!isOn(a)) return;
      const o = occ(a, now);
      if (!o.prev) return;
      const t = o.prev.getTime();
      if (t > (ack[a.id] || 0)) {
        ack[a.id] = t; changed = true;
        if (now - t <= 864e5) queueRing(a, o.prev, now - t > 120000);
      }
    });
    Object.keys(snooze).forEach(id => {
      if (now.getTime() >= snooze[id]) {
        const a = allAlarms().find(x => x.id === id);
        delete snooze[id]; changed = true;
        if (a && isOn(a)) { const o = occ(a, now); queueRing(a, o.prev || now, false); }
      }
    });
    if (changed) save();
  }
  function tick() { checkAlarms(); updateTexts(); }

  /* ----- Kontrol UI ----- */
  $("#alarm-default-time").value = defaultTime;
  $("#alarm-time").value = defaultTime;
  $("#alarm-default-time").addEventListener("change", e => {
    if (!e.target.value) return;
    defaultTime = e.target.value; safeSet("alarmTime", defaultTime);
    renderList(); toast(`Jam alarm otomatis: ${defaultTime} ⏰`);
  });

  $("#alarm-test").addEventListener("click", () => queueRing({ id: "test", kind: "test", emoji: "🔔", label: "Tes Alarm" }, new Date(), false));

  function notifLabel() {
    const b = $("#notif-btn");
    if (!("Notification" in window)) { b.textContent = "Notifikasi tidak didukung"; return; }
    b.textContent = Notification.permission === "granted" ? "Notifikasi aktif ✅" : "Aktifkan Notifikasi 🔔";
  }
  $("#notif-btn").addEventListener("click", async () => {
    if (!("Notification" in window)) return toast("Browser ini belum mendukung notifikasi");
    if (Notification.permission === "granted") return toast("Notifikasi sudah aktif ✅");
    if (Notification.permission === "denied") return toast("Notifikasi diblokir. Aktifkan lewat pengaturan situs di browser.");
    try { const r = await Notification.requestPermission(); toast(r === "granted" ? "Notifikasi aktif ✅" : "Notifikasi tidak diizinkan"); } catch {}
    notifLabel();
  });
  notifLabel();

  $("#alarm-form").addEventListener("submit", e => {
    e.preventDefault();
    const label = $("#alarm-label").value.trim(), date = $("#alarm-date").value, time = $("#alarm-time").value, repeat = $("#alarm-repeat").value;
    if (!label || !date || !time) return;
    if (repeat === "none" && new Date(date + "T" + time) <= new Date()) return toast("Waktu alarm sudah lewat, pilih waktu yang akan datang 🕐");
    const id = "c-" + Date.now();
    custom.push({ id, label, date, time, repeat, emoji: "⏰" });
    enabledMap[id] = true; ack[id] = Date.now();
    save(); e.target.reset(); $("#alarm-time").value = defaultTime;
    renderList(); tick(); toast("Alarm ditambahkan ⏰");
  });

  renderList(); tick(); setInterval(tick, 1000);
})();
