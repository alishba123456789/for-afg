(() => {
const $ = id => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Starfield with a slowly turning spiral galaxy
function cxSky(canvas) {
  const c = canvas.getContext('2d');
  const stars = Array.from({length: 140}, () => [Math.random()-.5, Math.random()-.5, Math.random()]);
  const galaxy = Array.from({length: 500}, (_, i) => {
    const r = Math.random() ** .8, a = r*7 + (i%3)*2.094 + (Math.random()-.5)*.7;
    return [r, a];
  });
  let t = 0, last = 0;
  (function draw(now = 0) {
    requestAnimationFrame(draw);
    // half the frame rate, and no drawing for the closed intro
    if (now - last < 32 || canvas.closest('.is-leaving')) return;
    last = now;
    const box = canvas.getBoundingClientRect();
    if (!box.width || box.bottom < 0 || box.top > innerHeight) return;
    const w = box.width|0, h = box.height|0;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    else if (still && t) return;
    t++; c.clearRect(0,0,w,h);
    const R = Math.min(w,h)*.55;
    for (const [r,a] of galaxy) {
      const q = a + t*.0006;
      c.fillStyle = r < .25 ? 'rgba(255,220,170,.55)' : 'rgba(130,165,235,.35)';
      c.fillRect(w*.68 + Math.cos(q)*r*R, h*.3 + Math.sin(q)*r*R*.42 + Math.cos(q)*r*R*.18, 1.5, 1.5);
    }
    for (const s of stars) {
      s[2] -= still ? 0 : .0007; if (s[2] <= .05) s[2] = 1;
      const x = w/2 + s[0]*w/s[2]*.6, y = h/2 + s[1]*h/s[2]*.6, z = (1-s[2])*2;
      c.fillStyle = `rgba(230,238,255,${.25+z/2})`;
      c.fillRect(x, y, z+.4, z+.4);
    }
  })();
}
document.querySelectorAll('.cx canvas').forEach(cxSky);

new IntersectionObserver(([e]) => { if (e.isIntersecting) $('cxIntro').classList.add('cx-on'); }, {threshold:.4}).observe($('cxIntro'));
document.querySelectorAll('.cx-seq').forEach(el => [...el.children].forEach((k,i) => k.style.setProperty('--i', i)));

function cxScene(n) {
  document.querySelectorAll('.cx-scene').forEach((s,i) => { s.hidden = i !== n-2; s.classList.toggle('cx-on', i === n-2); });
  $('cxScroll').scrollTop = 0;
  if (n === 3) cxConstellation();
}
$('cxEnter').onclick = () => { $('cxOverlay').hidden = false; document.body.style.overflow = 'hidden'; cxScene(2); };
$('cxClose').onclick = () => { $('cxOverlay').hidden = true; document.body.style.overflow = 'auto'; };
document.querySelectorAll('[data-cx]').forEach(b => b.onclick = () => cxScene(+b.dataset.cx));

function cxConstellation() {
  const letters = [
    [[2,42],[9,26],[16,5],[23,26],[30,42],null,[9,26],[23,26]],
    [[58,5],[39,5],[39,23],[39,42],null,[39,23],[53,23]],
    [[96,10],[84,4],[70,12],[68,30],[80,43],[95,37],[96,25],[84,25]]
  ];
  let lines = '', dots = '', n = 0;
  for (const path of letters) path.forEach((p,i) => {
    if (!p) return;
    const q = path[i-1], d = still ? 0 : n++*.3;
    if (q) lines += `<line pathLength="1" x1="${q[0]}" y1="${q[1]}" x2="${p[0]}" y2="${p[1]}" style="animation-delay:${d}s"/>`;
    dots += `<circle cx="${p[0]}" cy="${p[1]}" r="1" style="animation-delay:${d}s"/>`;
  });
  $('cxSvg').innerHTML = lines + dots;
}

const wishes = [
  "I pray you get an IT job in Canada that you actually love, and then act all professional like I don't know how corny you are.",
  "May you be so stable that bills don't scare you and you can say “order whatever you want” without checking your account first hehe.",
  "Mister, stop thinking you're behind in life. You're doing amazing and I'm your proudest fan, okay?",
  "May Allah give Ammi Abbu long, healthy, happy lives, and may they keep showing off their son. Fair enough, I would too.",
  "May you and your brother stay best buddies forever, fights and all. Be a good bhai!",
  "I pray you stay healthy and fit. Drink water, eat properly, sleep on time. Yes, I'm nagging. It's my birthright.",
  "B12, please behave! May your levels get back to normal and may Allah keep every illness far away from my jaan.",
  "May you sleep like a baby, wake up tension free and never overthink. Leave some overthinking for me.",
  "May Allah put so much Barakah in your rizq, time, work and health that you're like, wait, itna acha?",
  "Wherever life takes you, may you always stay close to Allah, and may He guide and protect you every single day.",
  "May you always stay connected to Muhammad ﷺ and his Ahlul Bayt (عليهم السلام), and may their light guide your way.",
  "May you never miss your namaz and rozay and keep growing in your Deen. I'm cheering for you in this too.",
  "May you get only real, loyal friends. Fake people, please exit from the back door, thank you.",
  "May everyone give you the same love and effort you give them. Anyone who doesn't will have to deal with me.",
  "May Barça win again and again, so I don't have to deal with your sad face. VISCA BARÇA, I guess!",
  "May you go to New York and walk around like the main character. Take pictures. Actually, take me.",
  "Stay my cute space nerd forever. Keep staring at the stars, just look at your wife sometimes too.",
  "May you get your PS5 and lots of gaming days. I promise I'll only disturb you like seventeen times.",
  "May Calgary treat you like a king and feel like home. Also tell the cold to be nice to my husband.",
  "May our Nikkah be easy and full of Barakah, both families happy, and you blushing the whole time hehe.",
  "Our own little home, one blanket, chai, groceries, and us arguing about who makes the chai. (It's you.)",
  "May we stay patient and honest, never let ego win, and you always admit I'm right. Okay fine, sometimes.",
  "May we get all our boring cute things: lazy weekends, evening walks, silly laughs and sleeping next to each other. Best life ever.",
  "May Allah always be pleased with you, keep you on the path of Haq and give you a beautiful Dunya and an even more beautiful Aakhirah. Ameen, my jaan."
];
let found = 0;
wishes.forEach((wish, i) => {
  const b = document.createElement('button');
  b.className = 'cx-star'; b.textContent = '✦';
  b.setAttribute('aria-label', 'Star ' + (i+1));
  b.style.setProperty('--x', Math.sin(i*7)*14 + 'px');
  b.style.setProperty('--y', Math.cos(i*5)*9 + 'px');
  b.onclick = () => {
    if (!b.classList.contains('cx-lit')) { b.classList.add('cx-lit'); found++; }
    $('cxCount').textContent = `Stars discovered: ${found}/24`;
    $('cxWish').textContent = wish;
    $('cxFinal').disabled = found < 24;
  };
  $('cxStars').append(b);
});

// Load the song while the first screen is showing, so it starts on the tap
const song = $('backgroundMusic');
song.preload = 'auto';
song.load();

// Voice note
const a = $('cxAudio'), music = $('backgroundMusic'), video = $('birthdayVideo');
const bars = Array.from({length: 48}, (_, i) => {
  const bar = document.createElement('i');
  bar.style.setProperty('--h', 18 + Math.abs(Math.sin(i*1.7)*Math.cos(i*.4))*80 + '%');
  $('cxWave').append(bar); return bar;
});
const time = s => isFinite(s) ? `${s/60|0}:${String(s%60|0).padStart(2,'0')}` : '0:00';
function update() {
  const p = a.currentTime / a.duration || 0;
  $('cxSeek').value = p*100;
  bars.forEach((b,i) => b.classList.toggle('cx-lit', i/48 < p));
  $('cxTime').textContent = `${time(a.currentTime)} / ${time(a.duration)}`;
}
a.ontimeupdate = a.onloadedmetadata = update;
const missing = () => $('cxTime').textContent = 'Voice note not added yet';
a.onerror = missing; if (a.error) missing();
$('cxPlay').onclick = () => a.paused ? a.play().catch(missing) : a.pause();
$('cxReplay').onclick = () => { a.currentTime = 0; a.play().catch(missing); };
$('cxSeek').oninput = e => { if (a.duration) a.currentTime = e.target.value/100*a.duration; };
a.onplay = () => { $('cxPlay').textContent = 'Pause'; video.pause(); music.pause(); setTimeout(() => music.pause(), 200); };
a.onpause = () => $('cxPlay').textContent = 'Play';
video.addEventListener('play', () => { if (!video.paused) a.pause(); });
music.addEventListener('play', () => a.pause());
})();
