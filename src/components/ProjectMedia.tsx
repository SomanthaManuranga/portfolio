/**
 * Project card visuals built from real project output: result images, before/after wipes,
 * real charts and headline numbers. Each one shows a still "poster" and only moves while
 * its card is live (hovered, or scrolled into view), which the wrapper marks with .is-live.
 */
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { asset } from './ui';

type Corner = 'tl' | 'tr' | 'bl';
export type MediaProps = { live: boolean };

const img = (name: string) => asset(`images/projects/${name}.webp`);

function Chip({ at, hot, children }: { at: Corner; hot?: boolean; children: ReactNode }) {
  return <span className={`pm-chip ${at}${hot ? ' pm-hot' : ''}`}>{children}</span>;
}

/** Step through a list while live; rest on `rest` otherwise. */
function useCycle(n: number, live: boolean, ms: number, rest = 0) {
  const [i, setI] = useState(rest);
  useEffect(() => {
    if (!live) {
      setI(rest);
      return;
    }
    const t = window.setInterval(() => setI((x) => (x + 1) % n), ms);
    return () => window.clearInterval(t);
  }, [live, n, ms, rest]);
  return i;
}

/* ---------- B: input → output wipe ---------- */
function Wipe({ before, after, side, children }: { before: ReactNode; after: ReactNode; side?: boolean; children?: ReactNode }) {
  return (
    <div className={`pm pm-wipe${side ? ' pm-wipe-side' : ''}`}>
      <div className="pm-layer">{after}</div>
      <div className="pm-layer pm-clip">{before}</div>
      <span className="pm-bar" />
      {children}
    </div>
  );
}

/* ---------- A: real photo, optional clip or slides ---------- */
function Photo({
  src,
  pos = 'center',
  clip,
  live,
  children,
}: {
  src: string;
  pos?: string;
  clip?: string;
  live: boolean;
  children?: ReactNode;
}) {
  return (
    <div className="pm pm-photo">
      <img className="pm-img pm-kb" src={img(src)} alt="" loading="lazy" style={{ objectPosition: pos }} />
      {clip && live && <img className="pm-img pm-cliplayer" src={img(clip)} alt="" />}
      {children}
    </div>
  );
}

/* ---------- A: real chart, turned dark, drawn in ---------- */
function Figure({ src, reveal, children }: { src: string; reveal: 'x' | 'y'; children?: ReactNode }) {
  return (
    <div className={`pm pm-figure rv-${reveal}`}>
      <img className="pm-fig" src={img(src)} alt="" loading="lazy" />
      {children}
    </div>
  );
}

/* ================= The projects ================= */

function Backdoor() {
  return (
    <div className="pm pm-metric">
      <div className="pm-mrow">
        <div className="pm-mhead">
          <span>Attack success rate</span>
          <span className="pm-mval">
            <s>95.0%</s> <b>1.7%</b>
          </span>
        </div>
        <div className="pm-track">
          <i className="pm-ghost" style={{ width: '95%' }} />
          <i className="pm-fillbar bad" style={{ '--from': '95%', '--to': '1.7%' } as CSSProperties} />
        </div>
      </div>
      <div className="pm-mrow">
        <div className="pm-mhead">
          <span>Benign accuracy</span>
          <span className="pm-mval">
            <s>96.6%</s> <b>84.0%</b>
          </span>
        </div>
        <div className="pm-track">
          <i className="pm-ghost" style={{ width: '96.6%' }} />
          <i className="pm-fillbar" style={{ '--from': '96.6%', '--to': '84%' } as CSSProperties} />
        </div>
      </div>
      <div className="pm-mfoot">Backdoored model → after hybrid fine-tuning</div>
    </div>
  );
}

function Drawing() {
  const rows: [string, string, 'ok' | 'calc'][] = [
    ['Stellfuß M8', '× 4', 'ok'],
    ['Winkelsatz 8 40x40', '× 8', 'ok'],
    ['Profil 8 40x40', '1120 mm', 'ok'],
    ['Profil 8 40x40', '800 mm', 'ok'],
    ['Profil 8 40x40', '560 = 600 − 40', 'calc'],
  ];
  return (
    <Wipe
      side
      before={
        <div className="pm-paper">
          <img className="pm-contain" src={img('drawing-marked')} alt="" loading="lazy" />
          <Chip at="tl">PDF drawing</Chip>
        </div>
      }
      after={
        <div className="pm-side">
          <span className="pm-sidehead">Part list</span>
          {rows.map(([name, val, kind]) => (
            <div key={name + val} className="pm-li">
              <i className={kind} />
              <span>{name}</span>
              <b>{val}</b>
            </div>
          ))}
        </div>
      }
    />
  );
}

function Pneumonia() {
  return (
    <div className="pm pm-tiles">
      <figure>
        <img src={img('pneu-xray')} alt="" loading="lazy" />
        <figcaption>Chest X-ray</figcaption>
      </figure>
      <figure>
        <img src={img('pneu-xray')} alt="" loading="lazy" />
        <img className="pm-heat" src={img('pneu-resnet')} alt="" loading="lazy" />
        <figcaption>ResNet-50 looks here</figcaption>
      </figure>
      <figure>
        <img src={img('pneu-xray')} alt="" loading="lazy" />
        <img className="pm-heat d2" src={img('pneu-tinyvit')} alt="" loading="lazy" />
        <figcaption>TinyViT looks here</figcaption>
      </figure>
      <Chip at="bl" hot>
        Grad-CAM · pneumonia, both correct
      </Chip>
    </div>
  );
}

function Xray() {
  return (
    <div className="pm pm-photo">
      <img className="pm-img" src={img('xray-original')} alt="" loading="lazy" />
      <span className="pm-scan" />
      <span className="pm-target" style={{ left: '47.5%', top: '17%', width: '7.2%', height: '16.2%' }}>
        <em>labelled defect</em>
      </span>
      <Chip at="tl">Real X-ray of an aluminium casting</Chip>
    </div>
  );
}

function Quantum() {
  return (
    <Wipe
      side
      before={
        <div className="pm-paper">
          <img className="pm-contain" src={img('quantum-circuit')} alt="" loading="lazy" />
          <Chip at="tl">Figure from arXiv 2310.10451</Chip>
        </div>
      }
      after={
        <div className="pm-side">
          <span className="pm-sidehead">Dataset record</span>
          <dl className="pm-rec">
            <dt>figure</dt>
            <dd>3, page 10</dd>
            <dt>problem</dt>
            <dd>Quantum walk</dd>
            <dt>text</dt>
            <dd>Circuit of one step of the quantum walk for the path graph u − v − w.</dd>
          </dl>
        </div>
      }
    />
  );
}

function MathEq() {
  return (
    <div className="pm pm-pair">
      <div className="pm-eq">
        <span className="pm-sidehead">Equation in the paper</span>
        <div className="pm-formula">
          <i>H</i> = <span className="pm-sum">∑</span>
          <span className="pm-lim">
            <sup>N</sup>
            <sub>i=1</sub>
          </span>{' '}
          <i>H</i>
          <sub>i</sub> + <i>W</i>(<i>t</i>)
        </div>
      </div>
      <span className="pm-arrow" aria-hidden />
      <dl className="pm-rec pm-steps">
        <dt>name</dt>
        <dd>Hamiltonian</dd>
        <dt>where</dt>
        <dd>Equation (1), arXiv 1409.1785</dd>
        <dt>section</dt>
        <dd>Transport in a double quantum dot chain</dd>
        <dt>found by</dt>
        <dd>rules only, 0 LLM calls</dd>
      </dl>
    </div>
  );
}

const SHAPES = [
  { name: 'Circle', cfd: 1.589, cnn: 1.61, err: '1.32', d: 'M85 47a28 28 0 1 0 .01 0Z' },
  { name: 'Square', cfd: 1.764, cnn: 1.765, err: '0.056', d: 'M59 49h52v52H59Z' },
  { name: 'NACA 4412', cfd: 1.121, cnn: 1.125, err: '0.35', d: 'M26 80C44 56 96 58 146 80C104 85 54 90 26 80Z' },
  { name: 'NACA 0018', cfd: 1.186, cnn: 1.19, err: '0.33', d: 'M26 75C40 54 92 62 146 75C92 88 40 96 26 75Z' },
];
function Drag({ live }: MediaProps) {
  const i = useCycle(SHAPES.length, live, 1900, 2);
  const s = SHAPES[i];
  return (
    <div className="pm pm-drag">
      <svg viewBox="0 0 170 150" className="pm-flow" aria-hidden>
        {[24, 40, 56, 94, 110, 126].map((y) => (
          <path key={y} d={`M0 ${y}H170`} className="pm-stream" />
        ))}
        <path d={`M0 75H18M152 75H170`} className="pm-stream" />
        <path key={s.name} d={s.d} className="pm-shape" />
      </svg>
      <div className="pm-read">
        <span className="pm-sidehead">{s.name} · drag coefficient</span>
        {(
          [
            ['CFD', s.cfd],
            ['CNN', s.cnn],
          ] as [string, number][]
        ).map(([k, v]) => (
          <div key={k} className="pm-cmp">
            <span>{k}</span>
            <div className="pm-track">
              <i className={`pm-cmpbar${k === 'CNN' ? ' hot' : ''}`} style={{ width: `${(v / 2) * 100}%` }} />
            </div>
            <b>{v.toFixed(3)}</b>
          </div>
        ))}
        <span className="pm-err">
          error <b>{s.err}%</b>
        </span>
      </div>
    </div>
  );
}

function Funsd({ live }: MediaProps) {
  return (
    <Photo src="funsd-entities" live={live}>
      <span className="pm-chip tl pm-legend">
        <i style={{ background: '#2a34c9' }} />
        question
        <i style={{ background: '#1f8a34' }} />
        answer
        <i style={{ background: '#e8a020' }} />
        header
      </span>
    </Photo>
  );
}

function Corrosion() {
  return (
    <Wipe
      before={
        <>
          <img className="pm-img" src={img('corr-photo')} alt="" loading="lazy" />
          <Chip at="tl">Bridge photo</Chip>
        </>
      }
      after={
        <>
          <img className="pm-img" src={img('corr-unet')} alt="" loading="lazy" />
          <Chip at="tr" hot>
            U-Net: condition classes
          </Chip>
        </>
      }
    />
  );
}

function Rosbot({ live }: MediaProps) {
  return (
    <Photo src="rosbot-scene" clip="rosbot-run" live={live} pos="left center">
      <Chip at="tl">{live ? 'Maze 5 run, recorded' : 'Simulation and the map it builds'}</Chip>
    </Photo>
  );
}

function Alia({ live }: MediaProps) {
  return (
    <Photo src="alia-world" live={live} pos="center 42%">
      <Chip at="tl">Digital twin of the flat in Webots</Chip>
    </Photo>
  );
}

function Agv() {
  return (
    <div className="pm pm-screen">
      <div className="pm-window">
        <span className="pm-dots" />
        <img className="pm-scroll" src={img('agv-dashboard')} alt="" loading="lazy" />
      </div>
      <Chip at="bl">The dashboard, replaying a recorded CAN log</Chip>
    </div>
  );
}

function MlChallenge() {
  return (
    <Figure src="ml-actual-vs-predicted" reveal="x">
      <Chip at="tl">CatBoost · predicted vs actual · R² 0.804</Chip>
    </Figure>
  );
}

function Social() {
  return (
    <Figure src="social-top10" reveal="y">
      <Chip at="tr">Daily usage hours · top 10 countries</Chip>
    </Figure>
  );
}

function Thermo() {
  return (
    <Figure src="ir-simulation" reveal="x">
      <Chip at="bl">Simulated readings · spike detected</Chip>
    </Figure>
  );
}

const PRINTER = [
  { src: 'corexy-printer', label: 'Printing a part', pos: 'center 55%' },
  { src: 'corexy-sliced', label: 'Sliced model', pos: 'center 45%' },
  { src: 'corexy-part', label: 'Printed part', pos: 'center 72%' },
  { src: 'corexy-bowl', label: 'Printed part', pos: 'center 50%' },
];
function Printer({ live }: MediaProps) {
  const i = useCycle(PRINTER.length, live, 1800);
  return (
    <div className="pm pm-photo">
      {PRINTER.map((s, n) => (
        <img
          key={s.src}
          className={`pm-img pm-slide${n === 0 ? ' pm-kb' : ''}${n === i ? ' on' : ''}`}
          src={img(s.src)}
          alt=""
          loading="lazy"
          style={{ objectPosition: s.pos }}
        />
      ))}
      <Chip at="tl">{PRINTER[i].label}</Chip>
    </div>
  );
}

export const media: Record<string, (p: MediaProps) => JSX.Element> = {
  'llm-backdoor-defense': Backdoor,
  'drawing-parts-list': Drawing,
  'pneumonia-cnn-vit': Pneumonia,
  'xray-casting-defects': Xray,
  'quantum-circuit-dataset': Quantum,
  'math-understanding-dataset': MathEq,
  'cnn-drag-prediction': Drag,
  'layoutlmv3-funsd': Funsd,
  'corrosion-segmentation': Corrosion,
  'rosbot-maze': Rosbot,
  'alia-digital-twin': Alia,
  'agv-bms-monitor': Agv,
  'ml-challenge': MlChallenge,
  'social-media-eda': Social,
  'ir-thermometer': Thermo,
  'corexy-printer': Printer,
};
