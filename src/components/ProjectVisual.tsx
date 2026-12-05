/**
 * The visual at the top of a project card and of its case study.
 * Most projects use real output (see ProjectMedia); a few without a usable image keep a drawn scene.
 * A visual rests on a still frame and plays only while it is "live": the card is hovered or focused,
 * it has just scrolled into view (once), or, on touch screens, it is in view.
 */
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { projects, type Category } from '../data/content';
import { media } from './ProjectMedia';

function Dashboard() {
  const hs = [18, 30, 24, 38, 46];
  return (
    <svg viewBox="0 0 320 140" className="pv">
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={24 + i * 94} y="16" width="84" height="38" rx="5" className="pv-fill-soft" />
          <line x1={34 + i * 94} y1="30" x2={66 + i * 94} y2="30" className="pv-line" />
          <rect x={34 + i * 94} y="38" width={30 + i * 10} height="6" rx="3" className="pv-fill-accent" />
        </g>
      ))}
      <rect x="24" y="62" width="130" height="62" rx="5" className="pv-fill-soft" />
      {hs.map((h, i) => (
        <rect key={i} x={38 + i * 22} y={116 - h} width="12" height={h} rx="2" className={`pv-bar ${i === 4 ? 'hi' : ''}`} style={{ animationDelay: `${i * 0.1}s` }} />
      ))}
      <rect x="162" y="62" width="134" height="62" rx="5" className="pv-fill-soft" />
      <path d="M174 108 L198 94 L222 100 L246 80 L284 72" className="pv-accent-line pv-draw" pathLength={600} />
    </svg>
  );
}

function Ranking() {
  // Options ranked under uncertainty: one clear winner, with spread
  const rows = [
    { w: 196, spread: 26, hi: true },
    { w: 132, spread: 40, hi: false },
    { w: 96, spread: 34, hi: false },
  ];
  return (
    <svg viewBox="0 0 320 140" className="pv">
      <line x1="60" y1="16" x2="60" y2="112" className="pv-line" />
      {rows.map((r, i) => (
        <g key={i}>
          <text x="34" y={41 + i * 30} className="pv-label">0{i + 1}</text>
          <rect
            x="60"
            y={30 + i * 30}
            width={r.w}
            height="16"
            rx="3"
            className={r.hi ? 'pv-fill-accent' : 'pv-fill-soft'}
            style={{ transformBox: 'fill-box', transformOrigin: 'left', animation: `pvGrowX 4s cubic-bezier(0.22,1,0.36,1) ${i * 0.15}s infinite` }}
          />
          <line x1={60 + r.w - r.spread} y1={38 + i * 30} x2={60 + r.w + r.spread} y2={38 + i * 30} className="pv-line" style={{ stroke: '#f3f4f8' }} />
        </g>
      ))}
      <text x="60" y="132" className="pv-label">10,000 Monte Carlo draws</text>
    </svg>
  );
}

function Network() {
  const layers = [3, 5, 5, 2];
  const nodes = layers.flatMap((n, l) =>
    Array.from({ length: n }, (_, i) => ({ x: 50 + l * 74, y: 70 + (i - (n - 1) / 2) * 22, l })),
  );
  const edges = [];
  for (const a of nodes) for (const b of nodes) if (b.l === a.l + 1) edges.push([a, b]);
  return (
    <svg viewBox="0 0 320 140" className="pv">
      {edges.map(([a, b], i) => (
        <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="pv-edge" style={{ animationDelay: `${(i % 9) * 0.2}s` }} />
      ))}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r="5" className="pv-node" style={{ animationDelay: `${i * 0.1}s` }} />
      ))}
    </svg>
  );
}

const drawn: Record<string, () => JSX.Element> = {
  'study-program-intelligence': Ranking,
  'production-analytics-dashboard': Dashboard,
};

/** One colour per project area, used on the dark panel and for the dot next to the category name. */
export const categoryColor: Record<Category, string> = {
  'LLM & NLP': '#b79cff',
  'Computer Vision': '#5eead4',
  'Engineering AI': '#fbbf24',
  Robotics: '#6ee7a8',
  'Data & ML': '#7cb7ff',
};

function useLive(always: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(always);
  useEffect(() => {
    const el = ref.current;
    if (always || !el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = el.closest<HTMLElement>('.wcard') ?? el;
    const touch = matchMedia('(hover: none)').matches;
    let hover = false;
    let seen = false;
    const timers: number[] = [];
    const on = () => {
      hover = true;
      setLive(true);
    };
    const off = () => {
      hover = false;
      setLive(false);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        const inView = e.intersectionRatio >= 0.6;
        if (touch) return setLive(inView);
        if (!inView || seen) return;
        seen = true;
        // play once on arrival, left to right across the row
        const delay = (el.getBoundingClientRect().left / window.innerWidth) * 1400;
        timers.push(
          window.setTimeout(() => {
            setLive(true);
            timers.push(window.setTimeout(() => !hover && setLive(false), 5200));
          }, delay),
        );
      },
      { threshold: [0, 0.6] },
    );
    io.observe(el);
    if (!touch) {
      card.addEventListener('pointerenter', on);
      card.addEventListener('pointerleave', off);
      card.addEventListener('focus', on);
      card.addEventListener('blur', off);
    }
    return () => {
      io.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      card.removeEventListener('pointerenter', on);
      card.removeEventListener('pointerleave', off);
      card.removeEventListener('focus', on);
      card.removeEventListener('blur', off);
    };
  }, [always]);
  return [ref, live] as const;
}

/** `always` keeps it playing (used in the open case study). */
export default function ProjectVisual({ slug, className = '', always = false }: { slug: string; className?: string; always?: boolean }) {
  const [ref, live] = useLive(always);
  const category = projects.find((p) => p.slug === slug)?.category;
  const style = category ? ({ '--accent': categoryColor[category] } as CSSProperties) : undefined;
  const Media = slug in media ? media[slug] : null;
  const Drawn = drawn[slug] ?? Network;
  return (
    <div ref={ref} className={`pv-wrap dark-panel ${Media ? 'pm-wrap' : ''} ${live ? 'is-live' : ''} ${className}`} style={style} aria-hidden>
      {Media ? <Media live={live} /> : <Drawn />}
    </div>
  );
}
