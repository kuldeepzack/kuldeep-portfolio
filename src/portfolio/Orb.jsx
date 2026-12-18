import { useRef } from 'react';

const center = 300;
function line(meridian, value) {
  return Array.from({ length: 121 }, (_, step) => {
    const t = step / 120 * Math.PI * 2;
    const p = meridian ? t : value;
    const a = meridian ? value : t;
    const r = 186 + 19 * Math.sin(3 * a + 2 * p) + 13 * Math.cos(5 * p - 2 * a);
    const x = r * Math.sin(p) * Math.cos(a);
    const y = r * Math.cos(p);
    const z = r * Math.sin(p) * Math.sin(a);
    const u = x * .92 + z * .39;
    const v = y * .91 + z * .34 - x * .11;
    return `${step ? 'L' : 'M'}${(center + u).toFixed(1)},${(center + v).toFixed(1)}`;
  }).join('');
}
const parallels = Array.from({ length: 24 }, (_, i) => line(false, (i + 1) * Math.PI / 25));
const meridians = Array.from({ length: 18 }, (_, i) => line(true, i * Math.PI / 18));
const dots = [[85,192],[120,414],[147,119],[155,353],[205,76],[216,493],[243,142],[302,85],[327,490],[377,113],[399,458],[443,186],[479,385],[502,244],[513,310],[79,302],[425,92],[206,444]];

export default function Orb() {
  const scene = useRef(null);
  const move = (e) => {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    scene.current.style.setProperty('--rx', `${(e.clientY - box.top - box.height / 2) / -42}deg`);
    scene.current.style.setProperty('--ry', `${(e.clientX - box.left - box.width / 2) / 35}deg`);
  };
  const reset = () => { scene.current.style.setProperty('--rx', '0deg'); scene.current.style.setProperty('--ry', '0deg'); };
  return <div className="orb-frame" onPointerMove={move} onPointerLeave={reset} aria-hidden="true">
    <div className="scene-caption"><span><i /> SIGNAL / 01</span><span>INTERACTIVE STUDY</span></div>
    <div className="orbit-scene" ref={scene}>
      <svg viewBox="0 0 600 600" className="orb-svg" fill="none">
        <defs>
          <linearGradient id="wire" x1="105" y1="112" x2="499" y2="475" gradientUnits="userSpaceOnUse">
            <stop stopColor="#e9ffc0" /><stop offset=".26" stopColor="#c7ff73" /><stop offset=".63" stopColor="#5ddaa3" /><stop offset="1" stopColor="#47755a" />
          </linearGradient>
          <radialGradient id="orbglow"><stop stopColor="#75ff9b" stopOpacity=".19" /><stop offset="1" stopColor="#75ff9b" stopOpacity="0" /></radialGradient>
        </defs>
        <circle cx="300" cy="300" r="253" fill="url(#orbglow)" />
        <g stroke="#aad1b6" strokeOpacity=".22" strokeWidth="1">
          <circle cx="300" cy="300" r="225" strokeDasharray="2 7" /><circle cx="300" cy="300" r="260" />
          <path d="M300 30v540M30 300h540" strokeDasharray="3 8" />
        </g>
        <g className="orb-ring" stroke="#c6ff67"><circle cx="300" cy="300" r="260" strokeDasharray="56 1578" /><circle cx="300" cy="40" r="4" fill="#c6ff67" /></g>
        <g className="orb-core" stroke="url(#wire)">
          {parallels.map((path, i) => <path key={path} d={path} strokeWidth={i % 5 === 0 ? 1.46 : .86} opacity={i % 5 === 0 ? .86 : .59} />)}
          {meridians.map(path => <path key={path} d={path} strokeWidth=".76" opacity=".49" />)}
        </g>
        <g fill="#d2ff91" className="orb-dots">{dots.map(([x,y], i) => <circle key={x} cx={x} cy={y} r={i % 5 === 0 ? 3 : 1.4} opacity={i % 4 === 0 ? .85 : .43} />)}</g>
        <g stroke="#baff88" strokeOpacity=".8"><path d="M50 145h20m-10-10v20M530 433h20m-10-10v20M487 88h14m-7-7v14M129 493h12m-6-6v12" /></g>
      </svg>
    </div>
    <div className="scene-coordinate">28.53° N<br />77.39° E</div>
    <div className="scene-index">FIG 01<span> / </span> WEB INTERFACE</div>
  </div>;
}
