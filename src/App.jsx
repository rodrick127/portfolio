import { useEffect, useRef, useState } from 'react';
const photo = '/me.jpg';

const css = `
@import url('https://fonts.googleapis.com/css2?family=Unbounded:wght@500;800&family=Figtree:wght@400;600&display=swap');
html{scroll-behavior:smooth}
body{margin:0;background:#1b1464;color:#fff;font-family:Figtree,sans-serif;line-height:1.6}
.p{overflow:hidden}.w{max-width:1100px;margin:auto;padding:70px 22px;position:relative}
h1,h2,h3{font-family:Unbounded,sans-serif;line-height:1.1;margin:0 0 16px}
h1{font-size:clamp(2.6rem,9vw,6.5rem);font-weight:800}
h2{font-size:clamp(1.8rem,5vw,3rem)}
canvas{position:absolute;inset:0;width:100%;height:100%}
.hero{position:relative;min-height:100vh;display:flex;align-items:center}
.hg{display:grid;grid-template-columns:1.5fr 1fr;gap:40px;align-items:center;width:100%;box-sizing:border-box}
h1 span{display:block;animation:up .9s both cubic-bezier(.2,.8,.2,1)}
h1 span+span{animation-delay:.15s;color:#ffd23f}
.ph{position:relative;animation:float 6s ease-in-out infinite}
.ph img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover;object-position:top;border-radius:999px 999px 24px 24px;border:6px solid #ff5d8f;box-sizing:border-box}
.sun{position:absolute;width:110px;top:-30px;right:-20px;animation:spin 14s linear infinite;z-index:1}
a.b{display:inline-block;margin:6px 10px 0 0;padding:11px 22px;border-radius:99px;background:#ffd23f;color:#1b1464;font-weight:600;text-decoration:none;transition:transform .2s}
a.b:hover{transform:translateY(-4px) rotate(-2deg)}a:focus-visible{outline:3px solid #fff;outline-offset:3px}
.tape{background:#ff5d8f;color:#1b1464;transform:rotate(-2deg) scale(1.03);white-space:nowrap;padding:14px 0;font:800 1.3rem Unbounded,sans-serif}
.tape div{display:inline-block;animation:slide 25s linear infinite}.tape span{margin-right:40px}
.card{border-radius:28px;padding:34px;margin-bottom:26px;color:#1b1464;transition:transform .15s;display:grid;grid-template-columns:1.4fr 1fr;gap:24px;align-items:center}
.card svg{width:100%;max-height:200px}
.card a.b{background:#1b1464;color:#fff}
.draw{stroke-dasharray:12 10;animation:dash 1.5s linear infinite}
.bar{transform-origin:bottom;transform-box:fill-box;animation:grow 2s ease-in-out infinite alternate}
.line{border-left:4px dashed #ffd23f;padding-left:24px;margin-bottom:30px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:40px}
.chip{display:inline-block;border:2px solid #7ee8c7;border-radius:99px;padding:6px 16px;margin:0 8px 10px 0;transition:.2s}
.chip:hover{background:#7ee8c7;color:#1b1464;transform:rotate(4deg)}
@keyframes up{from{opacity:0;transform:translateY(60px)}}
@keyframes float{50%{transform:translateY(-16px)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes slide{to{transform:translateX(-50%)}}
@keyframes dash{to{stroke-dashoffset:-22}}
@keyframes grow{from{transform:scaleY(.35)}}
.bar-top{position:fixed;top:0;left:0;height:6px;background:linear-gradient(90deg,#ffd23f,#ff5d8f,#7ee8c7);z-index:9;width:0}
.type{font:500 1.15rem Unbounded,sans-serif;color:#7ee8c7;min-height:2em}
.type:after{content:'|';animation:blink .8s step-end infinite}
.orbit{position:absolute;inset:-20px;pointer-events:none;animation:spin 20s linear infinite;z-index:2}
.orbit b{position:absolute;background:#fff;color:#1b1464;border-radius:99px;padding:4px 14px;animation:spin 20s linear infinite reverse}
.spark{position:fixed;width:10px;height:10px;border-radius:3px;pointer-events:none;z-index:9}
.wave{display:block;width:100%;height:80px}.wave path{animation:wave 7s linear infinite}
.rocket{position:absolute;right:30px;top:40px;width:90px;animation:float 3s ease-in-out infinite}
@supports(animation-timeline:view()){.card,.line{animation:pop both;animation-timeline:view();animation-range:entry 0% entry 70%}}
@keyframes pop{from{opacity:0;scale:.8}}
@keyframes blink{50%{opacity:0}}
@keyframes wave{to{transform:translateX(-400px)}}
.stage{text-align:center}.stage svg{width:100%;max-width:560px}
button.b{border:0;margin:6px;padding:11px 22px;border-radius:99px;background:#fff;color:#1b1464;font:600 1rem Figtree,sans-serif;cursor:pointer}
button.b[aria-pressed=true]{outline:3px solid #fff;outline-offset:3px}
.intro{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:50px;padding:50px 30px;box-sizing:border-box}
.intro .ph{width:min(400px,75vw,52vh)}
@media(max-width:760px){.hg,.card,.two{grid-template-columns:1fr}.ph{order:-1;max-width:240px;margin:30px auto 0}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

function Network() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let id, mouse = { x: -999, y: -999 };
    const dots = Array.from({ length: 60 }, () => ({ x: Math.random(), y: Math.random(), dx: (Math.random() - 0.5) / 1500, dy: (Math.random() - 0.5) / 1500 }));
    const move = (e) => { const r = c.getBoundingClientRect(); mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const draw = () => {
      const W = (c.width = c.offsetWidth), H = (c.height = c.offsetHeight);
      const pts = dots.map((d) => {
        d.x = (d.x + d.dx + 1) % 1; d.y = (d.y + d.dy + 1) % 1;
        return { x: d.x * W, y: d.y * H };
      });
      pts.forEach((a, i) => {
        x.fillStyle = '#7ee8c7'; x.beginPath(); x.arc(a.x, a.y, 2.5, 0, 7); x.fill();
        [...pts.slice(i + 1), mouse].forEach((b) => {
          const d = Math.hypot(a.x - b.x, a.y - b.y), max = b === mouse ? 180 : 110;
          if (d < max) { x.strokeStyle = `rgba(126,232,199,${(1 - d / max) * 0.6})`; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); }
        });
      });
      if (!still) id = requestAnimationFrame(draw);
    };
    draw();
    addEventListener('pointermove', move);
    return () => { cancelAnimationFrame(id); removeEventListener('pointermove', move); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}

function Extras() {
  const bar = useRef(null);
  useEffect(() => {
    const scroll = () => { const h = document.documentElement; bar.current.style.width = `${(h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100}%`; };
    const burst = (e) => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      for (let i = 0; i < 16; i++) {
        const s = document.createElement('i'), a = (i / 16) * Math.PI * 2;
        s.className = 'spark';
        Object.assign(s.style, { left: `${e.clientX}px`, top: `${e.clientY}px`, background: ['#ffd23f', '#ff5d8f', '#7ee8c7'][i % 3] });
        document.body.appendChild(s);
        s.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${Math.cos(a) * 90}px, ${Math.sin(a) * 90}px) rotate(200deg)`, opacity: 0 }], { duration: 700, easing: 'ease-out' }).onfinish = () => s.remove();
      }
    };
    addEventListener('scroll', scroll);
    addEventListener('click', burst);
    return () => { removeEventListener('scroll', scroll); removeEventListener('click', burst); };
  }, []);
  return <div ref={bar} className="bar-top" />;
}

function Typing() {
  const [n, setN] = useState(0);
  useEffect(() => { const id = setInterval(() => setN((v) => v + 1), 110); return () => clearInterval(id); }, []);
  const words = ['Web developer', 'Software developer', 'React.js builder', 'Hackathon participant'];
  let t = n % words.reduce((sum, w) => sum + w.length + 15, 0), i = 0;
  while (t >= words[i].length + 15) t -= words[i++].length + 15;
  return <p className="type">{words[i].slice(0, t)}</p>;
}

const moves = [
  { name: 'Code', color: '#7ee8c7', text: 'I build web apps with React.js, JavaScript, Tailwind CSS and SQLite.', arms: [[-35, 30], [35, 30]], legs: [-18, 18] },
  { name: 'Design', color: '#ff5d8f', text: 'Graphic Head at E-Cell SATI.', arms: [[-45, -35], [40, 5]], legs: [-30, 10] },
  { name: 'Dance', color: '#ffd23f', text: 'Management and Choreography Head at Rudras Dance Club.', arms: [[-30, -50], [30, -50]], legs: [-35, 35] },
  { name: 'Win', color: '#a78bfa', text: 'SwasthyaSetu won the Best Innovative Solution Award at Parentathon.', arms: [[-22, -55], [45, -10]], legs: [-10, 40] },
];

function Stage() {
  const [m, setM] = useState(0);
  const [play, setPlay] = useState(false);
  const [beat, setBeat] = useState(0);
  const audio = useRef(null);
  useEffect(() => {
    if (!play) return;
    const id = setInterval(() => setBeat((b) => b + 1), 480);
    return () => clearInterval(id);
  }, [play]);
  useEffect(() => {
    const a = audio.current;
    if (!play || !a) return;
    const o = a.createOscillator(), g = a.createGain();
    const step = beat % 8;
    o.type = 'triangle';
    o.frequency.value = [131, 392, 165, 440, 196, 523, 165, 392][step];
    g.gain.setValueAtTime(0.2, a.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.3);
    o.connect(g).connect(a.destination);
    o.start(); o.stop(a.currentTime + 0.3);
    if (step === 0 && beat) setM((v) => (v + 1) % moves.length);
  }, [beat]);
  const toggle = () => { audio.current ||= new (window.AudioContext || window.webkitAudioContext)(); audio.current.resume(); setPlay(!play); };
  const { color, text, arms, legs } = moves[m];
  const flip = play && beat % 2 ? -1 : 1;
  const limb = (d) => <path d={d} stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" style={{ d: `path("${d}")`, transition: 'd .3s cubic-bezier(.3,1.6,.5,1)' }} />;
  return (
    <section className="w stage">
      <h2>Make me dance</h2>
      <svg viewBox="-150 -110 300 230" role="img" aria-label="A dancing stick figure">
        <path d="M-30 -110L-130 100H40Z M30 -110L130 100H-40Z" fill={color} opacity=".22" />
        {[...Array(9)].map((_, i) => <rect key={i} x={-135 + i * 30} y="100" width="28" height="14" rx="3" fill={color} opacity={(i + beat) % 3 ? 0.35 : 1} />)}
        <g style={{ transform: `translateY(${play && beat % 2 ? 6 : 0}px) scaleX(${flip})`, transition: 'transform .25s' }}>
          {limb(`M0 -30L0 30`)}
          {limb(`M0 -18L${arms[0][0]} ${(arms[0][1] - 18) / 2 + 8}L${arms[0][0] * 1.7} ${arms[0][1]}`)}
          {limb(`M0 -18L${arms[1][0]} ${(arms[1][1] - 18) / 2 + 8}L${arms[1][0] * 1.7} ${arms[1][1]}`)}
          {limb(`M0 30L${legs[0]} 62L${legs[0] * 1.3} 96`)}
          {limb(`M0 30L${legs[1]} 62L${legs[1] * 1.3} 96`)}
          <clipPath id="face"><circle cy="-58" r="27" /></clipPath>
          <image href={photo} x="-42" y="-100" width="84" height="114" clipPath="url(#face)" />
          <circle cy="-58" r="27" fill="none" stroke={color} strokeWidth="4" />
        </g>
      </svg>
      <p aria-live="polite" style={{ color }}><b>{text}</b></p>
      {moves.map((v, i) => <button key={v.name} className="b" aria-pressed={i === m} style={{ background: v.color }} onClick={() => setM(i)}>{v.name}</button>)}
      <button className="b" onClick={toggle}>{play ? 'Stop the music' : 'Play the music'}</button>
    </section>
  );
}

const tilt = (e) => {
  if (e.pointerType !== 'mouse') return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  e.currentTarget.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
};
const flat = (e) => (e.currentTarget.style.transform = '');
const B = ({ href, children }) => <a className="b" href={href}>{children}</a>;
const skills = ['Java', 'JavaScript', 'React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'SQLite', 'Git', 'GitHub', 'Figma', 'VS Code'];

export default function App() {
  return (
    <main className="p">
      <style>{css}</style>
      <section className="intro">
        <div className="ph">
            <svg className="sun" viewBox="-50 -50 100 100" aria-hidden="true">
              {[...Array(12)].map((_, i) => <ellipse key={i} cx="0" cy="-32" rx="6" ry="16" fill="#ffd23f" transform={`rotate(${i * 30})`} />)}
            </svg>
            <img src={photo} alt="Rodrick Brown" />
            <div className="orbit" aria-hidden="true">
              <b style={{ left: '-10px', top: '45%' }}>React</b>
              <b style={{ right: '-10px', top: '60%' }}>Java</b>
              <b style={{ left: '35%', bottom: '-10px' }}>SQLite</b>
            </div>
          </div>
        <a className="b" href="#about">Scroll to meet me</a>
      </section>

      <header className="hero" id="about">
        <Network />
        <Extras />
        <div className="w">
          <div>
            <h1><span>Rodrick</span><span>Brown</span></h1>
            <Typing />
            <p>Final-year Computer Science student looking for an entry-level web or software developer role. I build web apps with React.js, JavaScript, Tailwind CSS and SQLite.</p>
            <B href="#work">See my work</B>
            <B href="mailto:rodrickbrown72@gmail.com">Email me</B>
            <B href="https://github.com/rodrick127">GitHub</B>
            <B href="https://www.linkedin.com/in/rodrick-brown-2b035329a/">LinkedIn</B>
          </div>
          
        </div>
      </header>

      <div className="tape" aria-hidden="true">
        <div>{[...skills, ...skills].map((s, i) => <span key={i}>{s}</span>)}</div>
      </div>

      <svg className="wave" viewBox="0 0 800 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40Q100 0 200 40T400 40T600 40T800 40T1000 40T1200 40V80H0Z" fill="#7ee8c7" opacity=".35" />
      </svg>

      <Stage />

      <section className="w" id="work">
        <h2>Things I’ve built</h2>
        <article className="card" style={{ background: '#7ee8c7' }} onPointerMove={tilt} onPointerLeave={flat}>
          <div>
            <h3>StrideON</h3>
            <p>A team prototype for athlete fitness assessment, with test selection, leaderboard and profile screens. Login is simulated.</p>
            <p><b>React Native, Expo, TypeScript</b></p>
            <B href="https://strideon-three.vercel.app">Open the demo</B>
            <B href="https://github.com/rodrick127/StrideON">View the code</B>
          </div>
          <svg viewBox="0 0 200 140" aria-hidden="true">
            {[50, 80, 65, 110, 130].map((h, i) => <rect key={i} className="bar" style={{ animationDelay: `${i * 0.25}s` }} x={10 + i * 38} y={140 - h} width="28" height={h} rx="8" fill="#1b1464" />)}
          </svg>
        </article>
        <article className="card" style={{ background: '#ffd23f' }} onPointerMove={tilt} onPointerLeave={flat}>
          <div>
            <h3>SwasthyaSetu</h3>
            <p>A rural healthcare app connecting patients, ASHA workers and doctors, with patient records in SQLite and referral workflows.</p>
            <p><b>React.js, SQLite, JavaScript, Tailwind CSS</b></p>
            <p>Won the Best Innovative Solution Award at Parentathon, a college hackathon.</p>
          </div>
          <svg viewBox="0 0 200 140" aria-hidden="true">
            <path className="draw" d="M30 110Q65 10 100 40T170 110" fill="none" stroke="#1b1464" strokeWidth="5" />
            {[[30, 110, 'Patient'], [100, 40, 'ASHA'], [170, 110, 'Doctor']].map(([cx, cy, t]) => (
              <g key={t}><circle cx={cx} cy={cy} r="14" fill="#ff5d8f" /><text x={cx} y={cy + 29} fontSize="12" textAnchor="middle" fill="#1b1464">{t}</text></g>
            ))}
          </svg>
        </article>
      </section>

      <section className="w two">
        <div>
          <h2>Experience</h2>
          <div className="line"><h3>Web Development Intern, Vault of Codes</h3><p>Oct to Nov 2025. Completed HTML, CSS and JavaScript tasks, used Git and improved pages from mentor feedback.</p></div>
          <div className="line"><h3>Software Development Intern, Cognifyz IT Solutions</h3><p>Offered Nov 2026. Selected for an internship covering coding, testing and software maintenance.</p></div>
          <h2>Education</h2>
          <p><b>B.Tech, Computer Science, 2023 to 2027</b><br />Samrat Ashok Technological Institute, Vidisha. GPA 7.69.</p>
          <p>Data structures and algorithms, OOP, DBMS, operating systems, computer networks.</p>
        </div>
        <div>
          <h2>Skills</h2>
          {skills.map((s) => <span className="chip" key={s}>{s}</span>)}
          <p>Currently learning SQL, Node.js and Express.js.</p>
          <h2>Beyond code</h2>
          <ul>
            <li>Smart India Hackathon participant, 2025 and 2026</li>
            <li>Presented research on SPACE (Self-Paced Academic Collaborative Ecosystem) at the 2nd National Conference on Advanced Computer Science and Information, 2026</li>
            <li>Graphic Head, E-Cell SATI</li>
            <li>Management and Choreography Head, Rudras Dance Club</li>
          </ul>
        </div>
      </section>

      <footer className="w">
        <svg className="rocket" viewBox="0 0 60 90" aria-hidden="true">
          <path d="M30 0C50 20 48 45 42 62H18C12 45 10 20 30 0Z" fill="#fff" />
          <circle cx="30" cy="28" r="8" fill="#7ee8c7" />
          <path d="M18 45L4 68L20 62ZM42 45L56 68L40 62Z" fill="#ff5d8f" />
          <path d="M22 66L30 90L38 66Z" fill="#ffd23f" />
        </svg>
        <h2>Let’s work together</h2>
        <B href="mailto:rodrickbrown72@gmail.com">Email me</B>
        <p>Based in Bhopal, Madhya Pradesh.</p>
      </footer>
    </main>
  );
}
