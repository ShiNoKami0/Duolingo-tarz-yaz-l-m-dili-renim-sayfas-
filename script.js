/* ═══════════════════════════════════════════════════════
   DATA — TRACKS & QUESTIONS
═══════════════════════════════════════════════════════ */
const TRACKS = {
  js: {
    name: 'JavaScript',
    icon: '🟨',
    units: [
      {
        name: 'Temel Kavramlar',
        icon: '🌱',
        color: '#22c55e',
        lessons: [
          {
            title: 'Değişkenler',
            icon: '📦',
            xp: 20,
            questions: [
              { type:'mcq', q:'Değişkenin değerini sonradan değiştirmek istiyorsun. Hangisini kullanırsın?', opts:['var','let','const','Hepsi aynı'], ans:1, explain:'`let` ile tanımlanan değişkenler yeniden atanabilir.' },
              { type:'tf', q:'`const` ile tanımlanan değişkenin değerini sonradan değiştirebilirsin.', code:null, ans:false, explain:'`const` immutable\'dır — değer ataması yapıldıktan sonra değiştirilemez.' },
              { type:'mcq', q:'Bu kodun çıktısı nedir?', code:{lang:'JS',lines:['let x = 5;','let y = "3";','console.log(x + y);']}, opts:['8','"53"','53','Hata'], ans:2, explain:'Sayı + string = string birleştirme: 5 + "3" = "53"' },
              { type:'fill', q:'Değişmez sabit tanımlamak için hangi kelimeyi kullanırsın?', hint:'c _ _ _ t', ans:'const', explain:'`const` = constant (sabit). Değer atamasından sonra değiştirilemez.' },
              { type:'wb', q:'Geçerli değişken tanımını oluştur:', words:['let','=','"Ali"',';','name','var','const','x'], ans:['let','name','=','"Ali"',';'], explain:'let name = "Ali"; → geçerli değişken tanımı.' }
            ]
          },
          {
            title: 'Veri Tipleri',
            icon: '🔤',
            xp: 25,
            questions: [
              { type:'mcq', q:'`typeof null` ifadesinin sonucu nedir?', opts:['"null"','"undefined"','"object"','"number"'], ans:2, explain:'JavaScript\'teki ünlü bug: typeof null === "object". Tarihsel bir tasarım hatasıdır.' },
              { type:'mcq', q:'Hangisi bir primitive tip DEĞİLDİR?', opts:['string','boolean','Array','undefined'], ans:2, explain:'Array, Object\'in alt türüdür — primitive değil, reference type\'dır.' },
              { type:'tf', q:'NaN (Not a Number) değerinin tipi "number"\'dır.', ans:true, explain:'typeof NaN === "number" — garip ama doğru!' },
              { type:'fill', q:'İki string birleştirme işlemine ne denir?', hint:'c _ _ _ _ t _ _ _ _ t _ _ n', ans:'concatenation', explain:'String concatenation: "merhaba" + " " + "dünya" = "merhaba dünya"' },
              { type:'cout', q:'Bu ifade ne üretir?', code:{lang:'JS',lines:['console.log(typeof []);']}, opts:['"array"','"object"','"list"','"undefined"'], ans:1, explain:'Diziler de objedir. typeof [] === "object"' }
            ]
          },
          {
            title: 'Fonksiyonlar',
            icon: '⚙️',
            xp: 30,
            questions: [
              { type:'mcq', q:'Bu fonksiyon ne döndürür?', code:{lang:'JS',lines:['function topla(a, b) {','  return a + b;','}','topla(3, 4);']}, opts:['3','4','7','undefined'], ans:2, explain:'return a + b → 3 + 4 = 7' },
              { type:'mcq', q:'Arrow function hangi şekilde yazılır?', opts:['function => (x) { x }','const f = (x) => x * 2','def f(x): return x','const f = function x => x'], ans:1, explain:'Arrow function: `const f = (x) => x * 2`' },
              { type:'tf', q:'Arrow function\'da tek satırlık ifadreler için `return` yazmaya gerek yoktur.', ans:true, explain:'Implicit return: `(x) => x * 2` ile `(x) => { return x * 2 }` aynıdır.' },
              { type:'wb', q:'Arrow function tanımla:', words:['const','double','=','(x)','x * 2','=>','function','let'], ans:['const','double','=','(x)','=>','x * 2'], explain:'const double = (x) => x * 2;' },
              { type:'fill', q:'Hiçbir parametre almayan ve hiçbir şey return etmeyen fonksiyona ne denir?', ans:'void', explain:'Void function: değer döndürmeyen (undefined döndüren) fonksiyon.' }
            ]
          }
        ]
      },
      {
        name: 'Kontrol Akışı',
        icon: '🔀',
        color: '#38bdf8',
        lessons: [
          {
            title: 'if / else / switch',
            icon: '🚦',
            xp: 25,
            questions: [
              { type:'mcq', q:'Bu kod ne yazdırır?', code:{lang:'JS',lines:['let yas = 17;','if (yas >= 18) {','  console.log("Reşit");','} else if (yas >= 13) {','  console.log("Genç");','} else {','  console.log("Çocuk");','}']}, opts:['"Reşit"','"Genç"','"Çocuk"','Hata'], ans:1, explain:'17 >= 18 → false, 17 >= 13 → true → "Genç"' },
              { type:'tf', q:'Switch-case ifadesinde `break` kullanmak isteğe bağlıdır.', ans:true, explain:'Doğru ama break olmadan "fall-through" olur — sonraki case\'ler de çalışır.' },
              { type:'fill', q:'if-else\'e alternatif tek satırlık koşul operatörü ne denir?', ans:'ternary', explain:'Ternary: koşul ? doğru : yanlış' },
              { type:'cout', q:'Bu kod ne yazdırır?', code:{lang:'JS',lines:['let x = 10;','console.log(x > 5 ? "Büyük" : "Küçük");']}, opts:['"Büyük"','"Küçük"','true','undefined'], ans:0, explain:'10 > 5 = true → "Büyük"' }
            ]
          },
          {
            title: 'Döngüler',
            icon: '🔄',
            xp: 30,
            questions: [
              { type:'mcq', q:'for döngüsü kaç kez çalışır?', code:{lang:'JS',lines:['for (let i = 0; i < 5; i++) {','  console.log(i);','}']}, opts:['4 kez','5 kez','6 kez','Sonsuz'], ans:1, explain:'i = 0,1,2,3,4 → 5 iterasyon.' },
              { type:'mcq', q:'Dizi elemanlarını modern şekilde döngülemek için ne kullanırsın?', opts:['for loop','while loop','for...of','do...while'], ans:2, explain:'for...of: `for (const item of arr) {}` — en okunabilir yöntem.' },
              { type:'tf', q:'`while` döngüsünün gövdesi en az bir kez çalışır.', ans:false, explain:'`while` koşulu baştan kontrol eder. `do...while` en az 1 kez çalışır.' },
              { type:'wb', q:'Dizinin her elemanını konsola yazdıran döngü kur:', words:['for','const','of','arr','{','console.log(item);','}','item','('], ans:['for','(','const','item','of','arr',')','{','console.log(item);','}'], explain:'for (const item of arr) { console.log(item); }' }
            ]
          }
        ]
      },
      {
        name: 'Diziler & Nesneler',
        icon: '📦',
        color: '#c084fc',
        lessons: [
          {
            title: 'Diziler',
            icon: '📋',
            xp: 30,
            questions: [
              { type:'mcq', q:'`dizi[2]` ne döndürür?', code:{lang:'JS',lines:['const dizi = ["elma", "armut", "kiraz", "erik"];']}, opts:['"elma"','"armut"','"kiraz"','"erik"'], ans:2, explain:'Diziler 0\'dan başlar: [0]="elma", [1]="armut", [2]="kiraz"' },
              { type:'fill', q:'Dizinin sonuna eleman eklemek için hangi metodu kullanırsın?', ans:'push', explain:'arr.push(değer) → dizinin sonuna ekler.' },
              { type:'tf', q:'`arr.map()` orijinal diziyi değiştirir.', ans:false, explain:'map() yeni bir dizi döndürür — orijinali değiştirmez (immutable).' },
              { type:'cout', q:'Sonuç ne olur?', code:{lang:'JS',lines:['const sayilar = [1,2,3,4,5];','console.log(sayilar.filter(x => x > 3));']}, opts:['[1,2]','[3,4,5]','[4,5]','[1,2,3]'], ans:2, explain:'filter(x => x > 3) → sadece 4 ve 5 koşulu sağlar.' }
            ]
          },
          {
            title: 'Nesneler',
            icon: '🧩',
            xp: 35,
            questions: [
              { type:'mcq', q:'Nesne özelliğine erişmenin YANLIŞ yolu hangisidir?', code:{lang:'JS',lines:['const kisi = { isim: "Ayşe", yas: 25 };']}, opts:['kisi.isim','kisi["isim"]','kisi->isim','kisi.yas'], ans:2, explain:'`->` operatörü JavaScript\'te yoktur. C/C++ veya PHP\'de kullanılır.' },
              { type:'tf', q:'`Object.keys()` metodunun döndürdüğü değer bir dizidir.', ans:true, explain:'Object.keys(obj) → [ "key1", "key2", ... ] şeklinde bir array döndürür.' },
              { type:'fill', q:'Nesnenin tüm değerlerini array olarak almak için hangi metodu kullanırsın?', ans:'Object.values', explain:'Object.values(obj) → nesnenin tüm property değerlerini döndürür.' },
              { type:'wb', q:'Nesne tanımla:', words:['const','araba','=','{','marka:','"BMW",','yil:','}','2024'], ans:['const','araba','=','{','marka:','"BMW",','yil:','2024','}'], explain:'const araba = { marka: "BMW", yil: 2024 }' }
            ]
          }
        ]
      }
    ]
  },
  python: {
    name:'Python', icon:'🐍',
    units:[
      { name:'Python Temelleri', icon:'🌱', color:'#22c55e',
        lessons:[
          { title:'Temel Sözdizimi', icon:'📝', xp:20, questions:[
            { type:'mcq', q:'Python\'da ekrana yazı basmak için:', opts:['console.log()','echo()','print()','write()'], ans:2, explain:'print() Python\'un temel çıktı fonksiyonudur.' },
            { type:'fill', q:'Python\'da yorum satırı hangi sembolle başlar?', ans:'#', explain:'# işareti ile başlayan satırlar Python yorumlarıdır.' },
            { type:'tf', q:'Python\'da değişken tipi belirtmek zorunludur.', ans:false, explain:'Python dynamically typed (dinamik tipli) bir dildir.' },
            { type:'cout', q:'Bu kodun çıktısı nedir?', code:{lang:'Python',lines:['x = 5','y = 3','print(x ** y)']}, opts:['15','8','125','243'], ans:2, explain:'** üs alma operatörüdür. 5^3 = 125' }
          ]},
          { title:'Listeler & Döngüler', icon:'📋', xp:25, questions:[
            { type:'mcq', q:'Python\'da listeye eleman eklemek için:', opts:['liste.add()','liste.push()','liste.append()','liste.insert(0, x)'], ans:2, explain:'append() listenin sonuna eleman ekler.' },
            { type:'tf', q:'Python\'da `range(5)` ifadesi 0\'dan 5\'e kadar (5 dahil) sayı üretir.', ans:false, explain:'range(5) → 0,1,2,3,4 (5 hariç). 5\'i dahil etmek için range(6).' },
            { type:'fill', q:'Python\'da listenin uzunluğunu almak için hangi fonksiyonu kullanırsın?', ans:'len', explain:'len(liste) → listenin eleman sayısını döndürür.' }
          ]}
        ]
      },
      { name:'Fonksiyon & OOP', icon:'⚙️', color:'#38bdf8',
        lessons:[
          { title:'Fonksiyonlar', icon:'🔧', xp:30, questions:[
            { type:'mcq', q:'Python\'da fonksiyon tanımlamak için hangi kelime kullanılır?', opts:['function','func','def','fn'], ans:2, explain:'`def` anahtar kelimesi Python\'da fonksiyon tanımlar.' },
            { type:'fill', q:'Bir fonksiyona varsayılan parametre değeri atamak için ne kullanırsın? (sembol)', ans:'=', explain:'def selamla(isim="Dünya"): ... → varsayılan değer = ile atanır.' },
            { type:'tf', q:'Python\'da bir fonksiyon birden fazla değer döndürebilir.', ans:true, explain:'return a, b → tuple olarak birden fazla değer döndürülür.' }
          ]}
        ]
      }
    ]
  },
  html: {
    name:'HTML & CSS', icon:'🌐',
    units:[
      { name:'HTML Temelleri', icon:'📄', color:'#f97316',
        lessons:[
          { title:'HTML Etiketler', icon:'🏷️', xp:20, questions:[
            { type:'mcq', q:'Sayfanın ana içerik alanı için hangi semantik etiket kullanılır?', opts:['<div>','<main>','<content>','<body>'], ans:1, explain:'<main> semantik HTML\'dir ve sayfanın ana içeriğini belirtir.' },
            { type:'fill', q:'Harici bir CSS dosyası bağlamak için hangi etiket kullanılır?', ans:'link', explain:'<link rel="stylesheet" href="style.css"> ile CSS bağlanır.' },
            { type:'tf', q:'`<br>` etiketi kapanış etiketine sahiptir.', ans:false, explain:'<br> self-closing (kendi kendini kapatan) bir etikettir.' }
          ]}
        ]
      }
    ]
  },
  java: {
    name:'Java', icon:'☕',
    units:[
      { name:'Java Temelleri', icon:'☕', color:'#f59e0b',
        lessons:[
          { title:'Merhaba Java!', icon:'👋', xp:20, questions:[
            { type:'mcq', q:'Java\'da ekrana yazdırmak için:', opts:['print("x")','console.log("x")','System.out.println("x")','echo "x"'], ans:2, explain:'System.out.println() Java\'nın standart çıktı metodudur.' },
            { type:'fill', q:'Java\'da integer değişken tipi nasıl yazılır?', ans:'int', explain:'int x = 5; → Java\'da tam sayı tipi "int"' },
            { type:'tf', q:'Java\'da her ifade noktalı virgülle bitmek zorundadır.', ans:true, explain:'Java\'da her statement noktalı virgülle biter.' }
          ]}
        ]
      }
    ]
  }
};

const LEVELS = [
  { name:'Acemi Kodlayıcı', min:0, max:100 },
  { name:'Junior Dev', min:100, max:250 },
  { name:'Kod Büyücüsü', min:250, max:500 },
  { name:'Senior Hacker', min:500, max:900 },
  { name:'Kod Tanrısı', min:900, max:1500 },
  { name:'10x Developer', min:1500, max:2500 },
  { name:'Yapay Zeka Boss', min:2500, max:99999 }
];

const ACHIEVEMENTS = [
  { id:'first_lesson', name:'İlk Adım', desc:'İlk dersi tamamla', icon:'🎯', xp:10 },
  { id:'streak_3',     name:'3 Günlük Seri', desc:'3 gün üst üste gir', icon:'🔥', xp:20 },
  { id:'perfect',      name:'Mükemmeliyetçi', desc:'%100 doğrulukla tamamla', icon:'💫', xp:50 },
  { id:'combo_5',      name:'Combo Master', desc:'5x combo yap', icon:'⚡', xp:30 },
  { id:'xp_100',       name:'XP Avcısı', desc:'100 XP kazan', icon:'⭐', xp:25 },
  { id:'xp_500',       name:'XP Ustası', desc:'500 XP kazan', icon:'🌟', xp:50 },
  { id:'speed_run',    name:'Speed Runner', desc:'Dersi 60s\'de bitir', icon:'⚡', xp:40 },
  { id:'level_2',      name:'Seviye Atladı!', desc:'Seviye 2\'ye ulaş', icon:'🆙', xp:15 },
];

const LEADERBOARD = [
  { name:'Ahmet K.', emoji:'👦', xp:2840, flag:'🇹🇷', me:false },
  { name:'Sarah M.', emoji:'👩', xp:2610, flag:'🇬🇧', me:false },
  { name:'Sen', emoji:'🦉', xp:0, flag:'🇹🇷', me:true },
  { name:'Carlos R.', emoji:'👨', xp:1890, flag:'🇪🇸', me:false },
  { name:'Yuki T.', emoji:'🧑', xp:1750, flag:'🇯🇵', me:false },
  { name:'Emma L.', emoji:'👩', xp:1340, flag:'🇫🇷', me:false },
  { name:'Ali V.', emoji:'🧑', xp:980, flag:'🇹🇷', me:false },
  { name:'Priya S.', emoji:'👩', xp:720, flag:'🇮🇳', me:false },
];

/* ═══════════════════════════════════════════════════════
   STATE
═══════════════════════════════════════════════════════ */
let S = {
  track: null,
  xp: 0,
  gems: 0,
  lives: 5,
  maxLives: 5,
  streak: 0,
  lastPlayDate: null,
  completedLessons: {},
  lessonStars: {},
  achievements: {},
  weeklyXP: [0,0,0,0,0,0,0],
  // runtime
  curUnit: 0,
  curLesson: 0,
  qIdx: 0,
  lessonXP: 0,
  lessonCorrect: 0,
  lessonStart: 0,
  answered: false,
  sel: null,
  wbPlaced: [],
  fillVal: '',
  combo: 0,
  maxCombo: 0,
  comboMult: 1,
};

function loadS() {
  try {
    const d = localStorage.getItem('cq2_state');
    if (d) {
      const p = JSON.parse(d);
      Object.assign(S, p);
    }
    // streak check
    const today = new Date().toDateString();
    if (S.lastPlayDate && S.lastPlayDate !== today) {
      const last = new Date(S.lastPlayDate);
      const diff = (new Date() - last) / 86400000;
      if (diff > 1.5) S.streak = 0;
    }
  } catch(e) {}
}

function saveS() {
  try {
    const d = {
      track: S.track, xp: S.xp, gems: S.gems,
      lives: Math.min(S.lives, S.maxLives),
      streak: S.streak, lastPlayDate: S.lastPlayDate,
      completedLessons: S.completedLessons,
      lessonStars: S.lessonStars,
      achievements: S.achievements,
      weeklyXP: S.weeklyXP
    };
    localStorage.setItem('cq2_state', JSON.stringify(d));
  } catch(e) {}
}

/* ═══════════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════════ */
function show(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(id);
  el.classList.add('active');
}

function lessonKey(ui, li) { return `${S.track}-${ui}-${li}`; }
function isDone(ui, li) { return !!S.completedLessons[lessonKey(ui, li)]; }
function isUnlocked(ui, li) {
  if (ui === 0 && li === 0) return true;
  if (li > 0) return isDone(ui, li - 1);
  const u = TRACKS[S.track].units[ui-1];
  return isDone(ui - 1, u.lessons.length - 1);
}
function getLevel() {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (S.xp >= LEVELS[i].min) return i;
  }
  return 0;
}
function getLevelProgress() {
  const lv = getLevel();
  const l = LEVELS[lv];
  const pct = Math.min(100, ((S.xp - l.min) / (l.max - l.min)) * 100);
  return { lv, l, pct };
}
function countDone() { return Object.keys(S.completedLessons).filter(k => k.startsWith(S.track+'-')).length; }

/* ═══════════════════════════════════════════════════════
   AUDIO (Web Audio API)
═══════════════════════════════════════════════════════ */
let audioCtx = null;
function getAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}
function playTone(freq, duration, type='sine', vol=0.15) {
  try {
    const ctx = getAudio();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    o.start(); o.stop(ctx.currentTime + duration);
  } catch(e) {}
}
function playCorrect() {
  playTone(520, 0.1, 'sine', 0.12);
  setTimeout(() => playTone(660, 0.15, 'sine', 0.1), 100);
  setTimeout(() => playTone(800, 0.2, 'sine', 0.08), 200);
}
function playWrong() {
  playTone(200, 0.15, 'sawtooth', 0.08);
  setTimeout(() => playTone(150, 0.2, 'sawtooth', 0.06), 100);
}
function playClick() { playTone(400, 0.08, 'sine', 0.06); }
function playLevelUp() {
  [523,659,784,1047].forEach((f,i) => setTimeout(() => playTone(f, 0.25, 'sine', 0.1), i*80));
}

/* ═══════════════════════════════════════════════════════
   TOAST SYSTEM
═══════════════════════════════════════════════════════ */
function toast(msg, type='', icon='🎉') {
  const c = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span>${icon}</span><span>${msg}</span>`;
  c.appendChild(t);
  setTimeout(() => { t.classList.add('exit'); setTimeout(() => t.remove(), 300); }, 3000);
}

/* ═══════════════════════════════════════════════════════
   ACHIEVEMENTS
═══════════════════════════════════════════════════════ */
function unlockAchievement(id) {
  const ach = ACHIEVEMENTS.find(a => a.id === id);
  if (!ach || S.achievements[id]) return;
  S.achievements[id] = Date.now();
  S.xp += ach.xp;
  S.gems += 5;
  saveS();
  toast(`Başarım Açıldı: ${ach.name}`, 'ach', ach.icon);
}
function checkAchievements() {
  const done = Object.keys(S.completedLessons).length;
  if (done >= 1) unlockAchievement('first_lesson');
  if (S.streak >= 3) unlockAchievement('streak_3');
  if (S.xp >= 100) unlockAchievement('xp_100');
  if (S.xp >= 500) unlockAchievement('xp_500');
  if (getLevel() >= 1) unlockAchievement('level_2');
}

/* ═══════════════════════════════════════════════════════
   PARTICLES
═══════════════════════════════════════════════════════ */
function spawnParticles(x, y, color='#22c55e', n=8) {
  for (let i = 0; i < n; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const angle = (i / n) * 360;
    const r = 40 + Math.random() * 40;
    const dx = Math.cos(angle * Math.PI/180) * r;
    const dy = Math.sin(angle * Math.PI/180) * r - 60;
    p.style.cssText = `left:${x}px;top:${y}px;width:${6+Math.random()*6}px;height:${6+Math.random()*6}px;background:${color};border-radius:${Math.random()>0.5?'50%':'3px'};animation-duration:${0.8+Math.random()*0.6}s;`;
    p.style.setProperty('--dx', dx+'px');
    p.style.setProperty('--dy', dy+'px');
    p.style.animationKeyframes = 'particleFly';
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1500);
  }
}

function confettiBurst() {
  const colors = ['#4ade80','#38bdf8','#fbbf24','#c084fc','#fb923c','#f472b6','#22d3ee'];
  for (let i = 0; i < 80; i++) {
    const c = document.createElement('div');
    c.className = 'confetti-v2';
    c.style.setProperty('--col', colors[i % colors.length]);
    c.style.setProperty('--dur', (1.5 + Math.random() * 1.5) + 's');
    c.style.setProperty('--del', (Math.random() * 0.6) + 's');
    c.style.setProperty('--rot', (360 + Math.random() * 360) + 'deg');
    c.style.setProperty('--dx', (-80 + Math.random() * 160) + 'px');
    c.style.setProperty('--w', (6 + Math.random() * 10) + 'px');
    c.style.setProperty('--h', (6 + Math.random() * 10) + 'px');
    c.style.setProperty('--br', Math.random() > 0.5 ? '50%' : '2px');
    c.style.left = (Math.random() * 100) + 'vw';
    c.style.top = '-20px';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 3500);
  }
}

/* ═══════════════════════════════════════════════════════
   TOPBAR / LEVEL BAR
═══════════════════════════════════════════════════════ */
function refreshTopbar() {
  document.getElementById('tb-xp').textContent = S.xp;
  document.getElementById('tb-streak').textContent = S.streak;
  document.getElementById('tb-gems').textContent = S.gems;
  // hearts
  const h = document.getElementById('tb-hearts');
  h.innerHTML = '';
  for (let i = 0; i < S.maxLives; i++) {
    const sp = document.createElement('span');
    sp.className = 'hrt' + (i >= S.lives ? ' lost' : '');
    sp.textContent = '❤️';
    h.appendChild(sp);
  }
  // level bar
  const {lv, l, pct} = getLevelProgress();
  document.getElementById('lb-name').textContent = `Seviye ${lv+1} — ${LEVELS[lv].name}`;
  document.getElementById('lb-xp-text').textContent = `${S.xp} / ${l.max} XP`;
  document.getElementById('lb-fill').style.width = pct + '%';
}

/* ═══════════════════════════════════════════════════════
   NAVIGATION
═══════════════════════════════════════════════════════ */
const TRACK_META = {
  js:     { tc:'#f7df1e', icon:'🟨', name:'JavaScript', shortName:'JS',    desc:"Web'in dili",      badge:'POPÜLER', badgeBg:'#f7df1e', badgeCol:'#000' },
  python: { tc:'#3b82f6', icon:'🐍', name:'Python',     shortName:'Python', desc:'Yapay Zeka & Veri', badge:'HOT 🔥',  badgeBg:'#3b82f6', badgeCol:'#fff' },
  html:   { tc:'#e34c26', icon:'🌐', name:'HTML & CSS',  shortName:'HTML',   desc:'Web Tasarımı',      badge:'',        badgeBg:'',        badgeCol:''     },
  java:   { tc:'#b07219', icon:'☕', name:'Java',        shortName:'Java',   desc:'OOP & Kurumsal',    badge:'',        badgeBg:'',        badgeCol:''     },
};

function renderWelcomeCards() {
  const grid = document.getElementById('track-grid-welcome');
  grid.innerHTML = '';

  Object.entries(TRACK_META).forEach(([id, m]) => {
    const totalLessons = TRACKS[id].units.reduce((s, u) => s + u.lessons.length, 0);
    const doneLessons = Object.keys(S.completedLessons).filter(k => k.startsWith(id+'-')).length;
    const pct = totalLessons > 0 ? Math.round(doneLessons / totalLessons * 100) : 0;
    const isActive = S.track === id;

    const card = document.createElement('div');
    card.className = 'track-card' + (isActive ? ' tc-active' : '');
    card.style.setProperty('--tc', m.tc);
    card.onclick = () => pickTrack(id);

    card.innerHTML = `
      ${m.badge ? `<div class="tc-badge" style="background:${m.badgeBg};color:${m.badgeCol}">${m.badge}</div>` : ''}
      ${isActive ? `<div class="tc-current-badge">DEVAM ET ▶</div>` : ''}
      <span class="tc-icon">${m.icon}</span>
      <div class="tc-name">${m.name}</div>
      <div class="tc-desc">${m.desc}</div>
      <div class="tc-levels">${totalLessons} ders • ${TRACKS[id].units.length} bölüm</div>
      <div class="tc-prog-bar"><div class="tc-prog-fill" style="width:${pct}%;background:${m.tc}"></div></div>
      <div style="font-size:11px;color:${pct>0?m.tc:'var(--text3)'};font-weight:800;margin-top:4px">${pct > 0 ? pct+'% tamamlandı' : 'Başlanmadı'}</div>`;

    grid.appendChild(card);
  });

  // Update start button
  const startBtn = document.getElementById('btn-start-main');
  if (S.track) {
    const m = TRACK_META[S.track];
    startBtn.innerHTML = `<span>${m.icon} ${m.name}'e Devam Et →</span>`;
    startBtn.onclick = () => pickTrack(S.track);
  } else {
    startBtn.innerHTML = '<span>🚀 JavaScript ile Başla</span>';
    startBtn.onclick = () => pickTrack('js');
  }
}

function goToWelcome() {
  document.getElementById('ws-xp').textContent = S.xp;
  document.getElementById('ws-streak').textContent = S.streak;
  document.getElementById('ws-done').textContent = Object.keys(S.completedLessons).length;
  renderWelcomeCards();
  show('welcome');
}

function pickTrack(id) {
  S.track = id;
  S.lives = S.maxLives;
  const today = new Date().toDateString();
  if (S.lastPlayDate !== today) {
    if (S.lastPlayDate) S.streak++;
    else S.streak = 1;
    S.lastPlayDate = today;
    const day = new Date().getDay();
    S.weeklyXP[day] = (S.weeklyXP[day] || 0);
    toast(`Bugün giriş yaptın! 🔥 ${S.streak} günlük seri!`, 'streak', '🔥');
  }
  saveS();
  // update topbar track indicator
  const m = TRACK_META[id];
  if (m) {
    document.getElementById('tb-track-icon').textContent = m.icon;
    document.getElementById('tb-track-name').textContent = m.shortName;
  }
  show('app');
  refreshTopbar();
  renderLearnTab();
  renderStatsTab();
  renderLeaderboard();
  switchTab('learn', document.querySelector('.nav-tab'));
}

function switchTab(tab, el) {
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('tab-'+tab).classList.add('active');
  playClick();
}

function backToMap() {
  show('app');
  refreshTopbar();
  renderLearnTab();
  renderStatsTab();
  renderLeaderboard();
  // always switch to learn tab when returning
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelector('.nav-tab').classList.add('active');
  document.getElementById('tab-learn').classList.add('active');
}

function exitLesson() {
  backToMap();
}

/* ═══════════════════════════════════════════════════════
   RENDER LEARN TAB
═══════════════════════════════════════════════════════ */
function renderLearnTab() {
  const track = TRACKS[S.track];
  const inner = document.getElementById('learn-inner');
  inner.innerHTML = '';

  // streak banner
  const banner = document.createElement('div');
  banner.className = 'streak-banner';
  banner.innerHTML = `
    <div class="sb-fire">🔥</div>
    <div class="sb-text">
      <div class="sb-title">${S.streak} Günlük Seri!</div>
      <div class="sb-sub">Her gün pratik yaparak seriyi kır!</div>
    </div>
    <div class="sb-val">${S.streak}</div>`;
  inner.appendChild(banner);

  // daily quest
  const done1 = countDone() >= 1;
  const done2 = S.xp >= 30;
  const dailyCard = document.createElement('div');
  dailyCard.className = 'daily-card';
  dailyCard.innerHTML = `
    <div class="dc-header"><span>⚡</span><div class="dc-title">Günlük Görevler</div></div>
    <div class="dc-tasks">
      <div class="dc-task">
        <div class="dc-task-icon">📚</div>
        <div class="dc-task-wrap">
          <div class="dc-task-name ${done1?'dc-done':''}">1 Ders Tamamla ${done1?'✓':''}</div>
          <div class="dc-bar"><div class="dc-bar-fill" style="width:${done1?100:0}%"></div></div>
        </div>
        <div class="dc-xp">+20 XP</div>
      </div>
      <div class="dc-task">
        <div class="dc-task-icon">⭐</div>
        <div class="dc-task-wrap">
          <div class="dc-task-name ${done2?'dc-done':''}">30 XP Kazan ${done2?'✓':''}</div>
          <div class="dc-bar"><div class="dc-bar-fill" style="width:${Math.min(100,S.xp/30*100)}%"></div></div>
        </div>
        <div class="dc-xp">+15 XP</div>
      </div>
    </div>`;
  inner.appendChild(dailyCard);

  // units & lessons
  track.units.forEach((unit, ui) => {
    const doneCount = unit.lessons.filter((_, li) => isDone(ui, li)).length;
    const allDone = doneCount === unit.lessons.length;

    // Use createElement to avoid destroying event listeners with innerHTML +=
    const header = document.createElement('div');
    header.className = 'section-header';
    header.style.cssText = `--sc:${unit.color}; background: linear-gradient(135deg, ${unit.color}22, transparent)`;
    header.innerHTML = `
      <div class="sh-icon">${unit.icon}</div>
      <div class="sh-info">
        <div class="sh-name">${unit.name}</div>
        <div class="sh-sub">${doneCount}/${unit.lessons.length} tamamlandı</div>
      </div>
      <div class="sh-badge">${doneCount}/${unit.lessons.length}</div>`;
    inner.appendChild(header);

    const path = document.createElement('div');
    path.className = 'lesson-path-v2';

    unit.lessons.forEach((lesson, li) => {
      const done = isDone(ui, li);
      const unlocked = isUnlocked(ui, li);
      const active = !done && unlocked;
      const stars = S.lessonStars[lessonKey(ui,li)] || 0;

      const node = document.createElement('div');
      node.className = 'path-node';

      if (li > 0) {
        const conn = document.createElement('div');
        conn.className = 'path-connector';
        conn.style.setProperty('--nc1', done ? unit.color : 'var(--border)');
        conn.style.setProperty('--nc2', active ? unit.color : 'var(--border)');
        path.appendChild(conn);
      }

      const orbWrap = document.createElement('div');
      orbWrap.className = 'lesson-orb-wrap' + (unlocked ? '' : ' locked');
      if (unlocked) orbWrap.onclick = () => { playClick(); startLesson(ui, li); };

      const orb = document.createElement('div');
      orb.className = 'lesson-orb ' + (done ? 'done' : active ? 'curr' : 'locked-orb');
      orb.textContent = done ? '✓' : active ? lesson.icon : '🔒';

      if (done && stars === (lesson.questions?.length)) {
        const star = document.createElement('div');
        star.className = 'perfect-star';
        star.textContent = '⭐';
        orb.appendChild(star);
      }

      const starsDiv = document.createElement('div');
      starsDiv.className = 'orb-stars';
      for (let s = 0; s < 3; s++) {
        const st = document.createElement('span');
        st.className = 'orb-star ' + (s < Math.min(3, stars) && done ? 'lit' : 'dim');
        st.textContent = '★';
        starsDiv.appendChild(st);
      }

      const label = document.createElement('div');
      label.className = 'orb-label';
      label.textContent = lesson.title;

      const xpBadge = document.createElement('div');
      xpBadge.className = 'orb-xp';
      xpBadge.textContent = `+${lesson.xp} XP`;

      orbWrap.appendChild(orb);
      orbWrap.appendChild(starsDiv);
      orbWrap.appendChild(label);
      orbWrap.appendChild(xpBadge);
      node.appendChild(orbWrap);
      path.appendChild(node);
    });

    // trophy
    const conn2 = document.createElement('div');
    conn2.className = 'path-connector';
    path.appendChild(conn2);
    const trophy = document.createElement('div');
    trophy.className = 'unit-trophy' + (allDone ? ' earned' : '');
    trophy.textContent = '🏆';
    path.appendChild(trophy);

    inner.appendChild(path);
    const spacer = document.createElement('div');
    spacer.style.height = '24px';
    inner.appendChild(spacer);
  });
}

/* ═══════════════════════════════════════════════════════
   RENDER STATS TAB
═══════════════════════════════════════════════════════ */
function renderStatsTab() {
  const inner = document.getElementById('stats-inner');
  const {lv} = getLevelProgress();
  const totalDone = Object.keys(S.completedLessons).length;
  const accuracy = S._totalAnswers > 0 ? Math.round(S._totalCorrect / S._totalAnswers * 100) : 0;

  inner.innerHTML = `
    <div class="profile-card">
      <div class="avatar">🦉</div>
      <div class="profile-info">
        <div class="profile-name">Kahraman Kodlayıcı</div>
        <div class="profile-level">Seviye ${lv+1} — ${LEVELS[lv].name}</div>
        <div class="profile-xp-total">${S.xp} toplam XP · ${S.gems} 💎</div>
      </div>
      <div class="profile-badge">${lv >= 3 ? '🔥' : lv >= 2 ? '💫' : lv >= 1 ? '⭐' : '🌱'}</div>
    </div>

    <div class="stat-section-title">İstatistikler</div>
    <div class="stat-grid">
      <div class="stat-card"><div class="sc-icon">⭐</div><div class="sc-val" style="color:var(--yellow)">${S.xp}</div><div class="sc-lab">Toplam XP</div></div>
      <div class="stat-card"><div class="sc-icon">🔥</div><div class="sc-val" style="color:var(--orange)">${S.streak}</div><div class="sc-lab">Günlük Seri</div></div>
      <div class="stat-card"><div class="sc-icon">✅</div><div class="sc-val" style="color:var(--green)">${totalDone}</div><div class="sc-lab">Ders Bitti</div></div>
      <div class="stat-card"><div class="sc-icon">⚡</div><div class="sc-val" style="color:var(--purple)">${S.maxCombo || 0}x</div><div class="sc-lab">Max Combo</div></div>
    </div>

    <div class="weekly-graph">
      <div class="wg-title">Bu Hafta</div>
      <div class="wg-bars" id="wg-bars"></div>
    </div>

    <div class="stat-section-title">Başarımlar</div>
    <div class="achievements-grid" id="ach-grid"></div>
  `;

  // weekly bars
  const days = ['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'];
  const today = new Date().getDay();
  const barsEl = document.getElementById('wg-bars');
  const maxXP = Math.max(...S.weeklyXP, 10);
  S.weeklyXP.forEach((xp, i) => {
    const pct = Math.max(8, (xp / maxXP) * 100);
    barsEl.innerHTML += `
      <div class="wg-bar-wrap">
        <div class="wg-bar ${i === today ? 'today' : xp > 0 ? 'has-data' : ''}" style="height:${pct}%"></div>
        <div class="wg-day">${days[i]}</div>
      </div>`;
  });

  // achievements
  const grid = document.getElementById('ach-grid');
  ACHIEVEMENTS.forEach(ach => {
    grid.innerHTML += `
      <div class="achievement-card ${S.achievements[ach.id] ? 'unlocked' : ''}">
        <div class="ach-icon">${ach.icon}</div>
        <div class="ach-info">
          <div class="ach-name">${ach.name}</div>
          <div class="ach-desc">${ach.desc}</div>
        </div>
      </div>`;
  });
}

/* ═══════════════════════════════════════════════════════
   RENDER LEADERBOARD
═══════════════════════════════════════════════════════ */
function renderLeaderboard() {
  const inner = document.getElementById('lb-inner');
  const sorted = [...LEADERBOARD.map(p => p.me ? {...p, xp: S.xp} : p)].sort((a,b) => b.xp - a.xp);
  const top3 = sorted.slice(0,3);
  const rest = sorted.slice(3);

  inner.innerHTML = `<div class="stat-section-title" style="margin-top:0">Bu Haftanın En İyileri</div>`;

  // podium
  const podium = `
    <div class="lb-podium">
      <div class="podium-place second">
        <div class="podium-avatar">${top3[1]?.emoji}</div>
        <div class="podium-name">${top3[1]?.name}</div>
        <div class="podium-xp">⭐ ${top3[1]?.xp}</div>
        <div class="podium-block" style="order:3">2</div>
      </div>
      <div class="podium-place first">
        <div>👑</div>
        <div class="podium-avatar">${top3[0]?.emoji}</div>
        <div class="podium-name">${top3[0]?.name}</div>
        <div class="podium-xp">⭐ ${top3[0]?.xp}</div>
        <div class="podium-block" style="order:4">1</div>
      </div>
      <div class="podium-place third">
        <div class="podium-avatar">${top3[2]?.emoji}</div>
        <div class="podium-name">${top3[2]?.name}</div>
        <div class="podium-xp">⭐ ${top3[2]?.xp}</div>
        <div class="podium-block" style="order:3">3</div>
      </div>
    </div>`;
  inner.insertAdjacentHTML('beforeend', podium);

  const listWrap = document.createElement('div');
  listWrap.className = 'lb-list';
  rest.forEach((p, i) => {
    const rank = i + 4;
    listWrap.innerHTML += `
      <div class="lb-item ${p.me ? 'me' : ''}">
        <div class="lb-rank">${rank}</div>
        <div class="lb-avatar" style="background:${p.me?'linear-gradient(135deg,var(--green-d),var(--blue-d))':'var(--card2)'}">${p.emoji}</div>
        <div class="lb-name">${p.name}${p.me?'<span class="me-tag">SEN</span>':''}</div>
        <div class="lb-flag">${p.flag}</div>
        <div class="lb-xp">⭐ ${p.xp}</div>
      </div>`;
  });
  inner.appendChild(listWrap);
}

/* ═══════════════════════════════════════════════════════
   LESSON START
═══════════════════════════════════════════════════════ */
function startLesson(ui, li) {
  S.curUnit = ui; S.curLesson = li;
  S.qIdx = 0; S.lessonXP = 0; S.lessonCorrect = 0;
  S.lessonStart = Date.now();
  S.combo = 0; S.maxCombo = 0; S.comboMult = 1;
  S.lives = S.maxLives;
  S.answered = false; S.sel = null; S.wbPlaced = []; S.fillVal = '';
  show('exercise');
  renderExHearts();
  renderQuestion();
}

function replayLesson() { startLesson(S.curUnit, S.curLesson); }

function renderExHearts() {
  const h = document.getElementById('ex-hearts');
  h.innerHTML = '';
  for (let i = 0; i < S.maxLives; i++) {
    const sp = document.createElement('span');
    sp.className = 'ex-heart' + (i >= S.lives ? ' lost' : '');
    sp.textContent = '❤️';
    sp.id = `exh-${i}`;
    h.appendChild(sp);
  }
}

function getCurLesson() { return TRACKS[S.track].units[S.curUnit].lessons[S.curLesson]; }
function getCurQ() { return getCurLesson().questions[S.qIdx]; }

/* ═══════════════════════════════════════════════════════
   RENDER QUESTION
═══════════════════════════════════════════════════════ */
function renderQuestion() {
  const lesson = getCurLesson();
  const q = getCurQ();
  const total = lesson.questions.length;

  S.answered = false; S.sel = null; S.wbPlaced = []; S.fillVal = '';

  // progress
  document.getElementById('ex-prog').style.width = (S.qIdx / total * 100) + '%';

  // combo
  const cb = document.getElementById('combo-badge');
  if (S.combo >= 2) {
    cb.classList.add('show');
    document.getElementById('combo-num').textContent = S.combo;
  } else {
    cb.classList.remove('show');
  }

  hideFB();
  const area = document.getElementById('ex-area');
  area.innerHTML = '';
  area.scrollTop = 0;

  const typeMap = { mcq:'Doğru cevabı seç', fill:'Boşluğu doldur', wb:'Cümleyi oluştur', tf:'Doğru mu Yanlış mı?', cout:'Çıktıyı bul' };
  const xpGain = Math.floor(lesson.xp / total) * S.comboMult;

  area.innerHTML += `
    <div class="ex-meta">
      <div class="ex-type-pill">${typeMap[q.type] || 'Soru'}</div>
      <div class="ex-xp-pill">+${xpGain} XP${S.comboMult > 1 ? ` 🔥${S.comboMult}x`:''}</div>
    </div>
    <div class="ex-question">${q.q}</div>`;

  if (q.code) {
    const lines = q.code.lines || [];
    const nums = lines.map((_, i) => i+1).join('\n');
    const highlighted = lines.map(l => highlight(l)).join('\n');
    area.innerHTML += `
      <div class="code-block">
        <div class="code-header">
          <div class="code-dots"><div class="code-dot cd-r"></div><div class="code-dot cd-y"></div><div class="code-dot cd-g"></div></div>
          <div class="code-lang">${q.code.lang || 'Code'}</div>
        </div>
        <div class="code-body">
          <div class="code-nums">${nums}</div>
          <div class="code-content">${highlighted}</div>
        </div>
      </div>`;
  }

  if (q.type === 'mcq') renderMCQ(q, area);
  else if (q.type === 'fill') renderFill(q, area);
  else if (q.type === 'wb') renderWB(q, area);
  else if (q.type === 'tf') renderTF(q, area);
  else if (q.type === 'cout') renderMCQ(q, area, true);

  setCheckBtn('off');
}

function highlight(line) {
  return line
    .replace(/\b(const|let|var|function|return|if|else|for|while|class|new|import|export|from|async|await|typeof|instanceof|true|false|null|undefined|def|print|range|len|append|and|or|not|in|is|elif|pass|break|continue)\b/g, '<span class="kw">$1</span>')
    .replace(/"([^"]*)"/g, '<span class="str">"$1"</span>')
    .replace(/'([^']*)'/g, '<span class="str">\'$1\'</span>')
    .replace(/\b(\d+\.?\d*)\b/g, '<span class="num">$1</span>')
    .replace(/\/\/.*/g, '<span class="cm">$&</span>')
    .replace(/#.*/g, '<span class="cm">$&</span>');
}

function renderMCQ(q, area, output=false) {
  const letters = ['A','B','C','D','E'];
  const grid = document.createElement('div');
  grid.className = 'mcq-grid' + (q.opts.length <= 4 ? ' two-col' : '');
  q.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = output ? 'code-output-opt' : 'mcq-btn';
    btn.id = 'opt-'+i;
    if (output) {
      btn.innerHTML = `<div class="cod-bullet"></div><span>${opt}</span>`;
    } else {
      btn.innerHTML = `<div class="mcq-letter">${letters[i]}</div><div class="mcq-text">${opt}</div>`;
    }
    btn.onclick = () => {
      if (S.answered) return;
      S.sel = i;
      document.querySelectorAll(output ? '.code-output-opt' : '.mcq-btn').forEach(b => b.classList.remove('sel'));
      btn.classList.add('sel');
      playClick();
      setCheckBtn('ready');
    };
    grid.appendChild(btn);
  });
  area.appendChild(grid);
}

function renderFill(q, area) {
  const wrap = document.createElement('div');
  wrap.className = 'fill-wrap';
  wrap.innerHTML = `<div class="fill-icon">⌨️</div>`;
  const inp = document.createElement('input');
  inp.className = 'fill-input'; inp.id = 'fill-inp';
  inp.placeholder = 'Cevabını yaz...';
  if (q.hint) inp.setAttribute('data-hint', q.hint);
  inp.oninput = e => {
    S.fillVal = e.target.value.trim();
    setCheckBtn(S.fillVal ? 'ready' : 'off');
  };
  inp.onkeydown = e => { if (e.key === 'Enter' && S.fillVal) onCheck(); };
  wrap.appendChild(inp);
  if (q.hint) {
    wrap.insertAdjacentHTML('beforeend', `<div class="fill-hint">İpucu: <span>${q.hint}</span></div>`);
  }
  area.appendChild(wrap);
  setTimeout(() => inp.focus(), 100);
}

function renderWB(q, area) {
  const answerArea = document.createElement('div');
  answerArea.className = 'wb-answer'; answerArea.id = 'wb-ans';
  answerArea.innerHTML = '<span class="wb-placeholder">Kelimelere tıkla...</span>';

  const bankWrap = document.createElement('div');
  bankWrap.className = 'wb-bank'; bankWrap.id = 'wb-bank';

  const shuffled = [...q.words].sort(() => Math.random() - 0.5);
  shuffled.forEach((word, i) => {
    const chip = document.createElement('span');
    chip.className = 'wb-chip'; chip.textContent = word;
    chip.id = 'wc-'+i; chip.dataset.word = word;
    chip.onclick = () => {
      if (S.answered || chip.classList.contains('used')) return;
      playClick();
      chip.classList.add('used');
      S.wbPlaced.push({ word, id: 'wc-'+i });
      rebuildAnswer();
      setCheckBtn(S.wbPlaced.length ? 'ready' : 'off');
    };
    bankWrap.appendChild(chip);
  });

  area.appendChild(answerArea);
  area.appendChild(bankWrap);

  function rebuildAnswer() {
    if (!S.wbPlaced.length) {
      answerArea.innerHTML = '<span class="wb-placeholder">Kelimelere tıkla...</span>';
      return;
    }
    answerArea.innerHTML = '';
    S.wbPlaced.forEach((item, idx) => {
      const ch = document.createElement('span');
      ch.className = 'wb-chip placed'; ch.textContent = item.word;
      ch.onclick = () => {
        if (S.answered) return;
        playClick();
        S.wbPlaced.splice(idx, 1);
        const orig = document.getElementById(item.id);
        if (orig) orig.classList.remove('used');
        rebuildAnswer();
        setCheckBtn(S.wbPlaced.length ? 'ready' : 'off');
      };
      answerArea.appendChild(ch);
    });
  }
}

function renderTF(q, area) {
  const wrap = document.createElement('div');
  wrap.className = 'tf-wrap';

  ['Doğru', 'Yanlış'].forEach((label, i) => {
    const btn = document.createElement('button');
    btn.className = 'tf-btn ' + (i === 0 ? 'true-btn' : 'false-btn');
    btn.id = 'tf-'+i;
    btn.innerHTML = `<div class="tf-icon">${i===0?'✅':'❌'}</div>${label}`;
    btn.onclick = () => {
      if (S.answered) return;
      S.sel = i === 0 ? true : false;
      document.querySelectorAll('.tf-btn').forEach(b => b.classList.remove('sel'));
      btn.classList.add('sel');
      playClick();
      setCheckBtn('ready');
    };
    wrap.appendChild(btn);
  });
  area.appendChild(wrap);
}

/* ═══════════════════════════════════════════════════════
   CHECK & FEEDBACK
═══════════════════════════════════════════════════════ */
function onCheck() {
  if (S.answered) { nextQ(); return; }
  const q = getCurQ();
  let correct = false;
  let correctStr = '';

  if (q.type === 'mcq' || q.type === 'cout') {
    if (S.sel === null) return;
    correct = S.sel === q.ans;
    correctStr = q.opts[q.ans];
    document.querySelectorAll('.mcq-btn, .code-output-opt').forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.ans) btn.classList.add('ok');
      else if (i === S.sel && !correct) btn.classList.add('ng');
    });
  } else if (q.type === 'fill') {
    if (!S.fillVal) return;
    const inp = document.getElementById('fill-inp');
    correct = S.fillVal.toLowerCase().trim() === q.ans.toLowerCase().trim();
    correctStr = q.ans;
    inp.classList.add(correct ? 'ok' : 'ng');
    inp.disabled = true;
  } else if (q.type === 'wb') {
    if (!S.wbPlaced.length) return;
    const placed = S.wbPlaced.map(p => p.word);
    correct = JSON.stringify(placed) === JSON.stringify(q.ans);
    correctStr = q.ans.join(' ');
    const aa = document.getElementById('wb-ans');
    if (aa) aa.classList.add(correct ? 'ok' : 'ng');
    aa.querySelectorAll('.wb-chip').forEach(c => {
      c.classList.remove('placed');
      c.classList.add(correct ? 'ok-chip' : 'ng-chip');
    });
  } else if (q.type === 'tf') {
    if (S.sel === null) return;
    correct = S.sel === q.ans;
    correctStr = q.ans ? 'DOĞRU' : 'YANLIŞ';
    document.querySelectorAll('.tf-btn').forEach(btn => {
      btn.disabled = true;
      const btnIsTrue = btn.classList.contains('true-btn');
      // always highlight the correct answer green
      if (btnIsTrue === q.ans) btn.classList.add('ok');
      // highlight the wrong user selection red
      else if (btnIsTrue === S.sel) btn.classList.add('ng');
    });
  }

  S.answered = true;
  if (!S._totalAnswers) S._totalAnswers = 0;
  if (!S._totalCorrect) S._totalCorrect = 0;
  S._totalAnswers++;

  const lesson = getCurLesson();
  const baseXP = Math.floor(lesson.xp / lesson.questions.length);

  if (correct) {
    S.combo++;
    if (S.combo > S.maxCombo) S.maxCombo = S.combo;
    S.comboMult = S.combo >= 5 ? 3 : S.combo >= 3 ? 2 : 1;
    const gained = baseXP * S.comboMult;
    S.lessonXP += gained;
    S.lessonCorrect++;
    S._totalCorrect++;
    playCorrect();
    showFB(true, getCorrectMsg(), q.explain);
    // particles
    const checkBtn = document.getElementById('btn-check');
    const rect = checkBtn.getBoundingClientRect();
    spawnParticles(rect.x + rect.width/2, rect.y, '#4ade80', 10);
    if (S.combo === 5) { toast('⚡ 5x COMBO!', 'combo', '⚡'); unlockAchievement('combo_5'); }
    if (S.combo === 3) toast('🔥 3x Combo!', 'combo', '🔥');
  } else {
    S.combo = 0; S.comboMult = 1;
    S.lives = Math.max(0, S.lives - 1);
    // update heart
    const lost = document.getElementById(`exh-${S.lives}`);
    if (lost) lost.classList.add('lost');
    playWrong();
    showFB(false, getWrongMsg(), `Doğru cevap: ${correctStr}. ${q.explain}`);

    if (S.lives === 0) {
      setTimeout(() => {
        hideFB();
        document.getElementById('fail-ans').textContent = `${S.lessonCorrect}/${lesson.questions.length}`;
        document.getElementById('fail-time').textContent = Math.floor((Date.now()-S.lessonStart)/1000) + 's';
        show('fail');
      }, 2000);
      return;
    }
  }

  // update combo badge
  const cb = document.getElementById('combo-badge');
  if (S.combo >= 2) {
    cb.classList.add('show');
    document.getElementById('combo-num').textContent = S.combo;
    cb.style.animation = 'none';
    setTimeout(() => cb.style.animation = '', 10);
  }

  setCheckBtn('next');
}

function getCorrectMsg() {
  const msgs = ['Süper! 🎯','Harika! ⭐','Mükemmel! 💫','Kesindi! 🔥','Tam isabet! 🎉','Bravo! 🚀'];
  return msgs[Math.floor(Math.random() * msgs.length)];
}
function getWrongMsg() {
  const msgs = ['Neredeyse! 😅','Bir daha dene! 💪','Öğrendik! 🧠','Hata = Öğrenmek! 📚'];
  return msgs[Math.floor(Math.random() * msgs.length)];
}

function showFB(correct, title, detail) {
  const bar = document.getElementById('fb-bar');
  bar.className = 'fb-bar up ' + (correct ? 'correct' : 'wrong');
  document.getElementById('fb-emoji').textContent = correct ? (S.combo >= 3 ? '🔥' : '✅') : '❌';
  document.getElementById('fb-title').textContent = title;
  document.getElementById('fb-detail').textContent = detail || '';
}
function hideFB() {
  document.getElementById('fb-bar').className = 'fb-bar';
}
function setCheckBtn(mode) {
  const btn = document.getElementById('btn-check');
  btn.className = 'btn-check ' + mode;
  btn.textContent = mode === 'next' || mode === 'next-btn' ? 'Devam →' : 'Kontrol Et';
  if (mode === 'next') btn.className = 'btn-check next-btn';
}

function nextQ() {
  const lesson = getCurLesson();
  S.qIdx++;
  if (S.qIdx >= lesson.questions.length) { endLesson(); return; }
  hideFB();
  renderQuestion();
}

/* ═══════════════════════════════════════════════════════
   END LESSON
═══════════════════════════════════════════════════════ */
function endLesson() {
  const lesson = getCurLesson();
  const key = lessonKey(S.curUnit, S.curLesson);
  const elapsed = Math.floor((Date.now() - S.lessonStart) / 1000);
  const total = lesson.questions.length;
  const acc = Math.round(S.lessonCorrect / total * 100);
  const perfect = S.lessonCorrect === total;

  // bonus for perfect
  if (perfect) {
    S.lessonXP += 50;
    unlockAchievement('perfect');
  }
  if (elapsed < 60) unlockAchievement('speed_run');

  const prevXP = S.xp;
  const prevLv = getLevel();

  if (!S.completedLessons[key]) {
    S.xp += S.lessonXP;
    S.gems += Math.floor(S.lessonXP / 10);
    S.streak = Math.max(1, S.streak);
    S.lastPlayDate = new Date().toDateString();
    const day = new Date().getDay();
    S.weeklyXP[day] = (S.weeklyXP[day] || 0) + S.lessonXP;
  }
  S.completedLessons[key] = true;
  S.lessonStars[key] = Math.ceil(S.lessonCorrect / total * 3);

  checkAchievements();
  saveS();

  const newLv = getLevel();
  const leveledUp = newLv > prevLv;

  // fill progress bar to 100%
  document.getElementById('ex-prog').style.width = '100%';

  setTimeout(() => {
    // victory screen
    document.getElementById('vic-xp').textContent = '+' + S.lessonXP;
    document.getElementById('vic-acc').textContent = acc + '%';
    document.getElementById('vic-combo').textContent = S.maxCombo + 'x';
    document.getElementById('vic-time').textContent = elapsed + 's';
    document.getElementById('vic-sub').textContent = `"${lesson.title}" — harika iş çıkardın!`;

    // xp bar animation
    const {pct, l} = getLevelProgress();
    document.getElementById('vic-xp-gain').textContent = '+' + S.lessonXP + ' XP';
    document.getElementById('vic-xp-fill').style.width = '0%';

    const pb = document.getElementById('perfect-badge');
    if (perfect) pb.style.display = 'inline-flex';
    else pb.style.display = 'none';

    show('victory');
    confettiBurst();
    playLevelUp();

    setTimeout(() => {
      document.getElementById('vic-xp-fill').style.width = pct + '%';
    }, 600);

    if (leveledUp) {
      setTimeout(() => showLevelUpModal(newLv), 2000);
    }
  }, 500);
}

function showLevelUpModal(lv) {
  const mc = document.getElementById('modal-container');
  mc.innerHTML = `
    <div class="modal-overlay" onclick="if(event.target===this)this.remove()">
      <div class="modal-box">
        <div class="modal-icon">🎊</div>
        <div class="modal-title">Seviye Atladın!</div>
        <div class="modal-sub">Tebrikler! Artık <strong style="color:var(--yellow)">Seviye ${lv+1} — ${LEVELS[lv].name}</strong> oldun!</div>
        <button class="modal-btn" onclick="document.getElementById('modal-container').innerHTML=''">Harika! 🚀</button>
      </div>
    </div>`;
  playLevelUp();
  toast(`Seviye ${lv+1}\'e ulaştın! 🎊`, 'lvlup', '🆙');
}

/* ═══════════════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════════════ */
loadS();

// update welcome stats
document.getElementById('ws-xp').textContent = S.xp;
document.getElementById('ws-streak').textContent = S.streak;
document.getElementById('ws-done').textContent = Object.keys(S.completedLessons).length;
renderWelcomeCards();

if (S.track) {
  const m = TRACK_META[S.track];
  if (m) {
    document.getElementById('tb-track-icon').textContent = m.icon;
    document.getElementById('tb-track-name').textContent = m.shortName;
  }
  show('app');
  refreshTopbar();
  renderLearnTab();
  renderStatsTab();
  renderLeaderboard();
  // activate learn tab
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelector('.nav-tab').classList.add('active');
  document.getElementById('tab-learn').classList.add('active');
} else {
  show('welcome');
}