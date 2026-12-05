import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { useEffect, useState, type CSSProperties } from 'react';
import type { FlowStep } from '../data/flows';

const STEP_MS = 4600;

/**
 * "How it works": the project told as numbered steps that play by themselves.
 * The line between two steps fills while a step is on screen, then the next one opens.
 * Resting the pointer on it or focusing it holds the current step; choosing a step stops the autoplay.
 * With reduced motion it does not play by itself.
 */
export default function FlowStory({ steps }: { steps: FlowStep[] }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(!reduce);
  const [held, setHeld] = useState(false);
  const running = playing && !held;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % steps.length), STEP_MS);
    return () => window.clearTimeout(t);
  }, [running, i, steps.length]);

  const vars = { '--flow-n': steps.length, '--flow-ms': `${STEP_MS}ms`, '--flow-state': running ? 'running' : 'paused' } as CSSProperties;

  return (
    <section
      className="flow"
      style={vars}
      aria-label="How it works, step by step"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="flow-head">
        <h3>How it works</h3>
        <button className="flow-toggle" onClick={() => setPlaying((v) => !v)} aria-pressed={playing}>
          {playing ? <Pause /> : <Play />}
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>

      <ol className="flow-track">
        {steps.map((s, n) => (
          <li key={s.t} className={`flow-step ${n === i ? 'on' : ''} ${n < i ? 'done' : ''}`}>
            <button
              onClick={() => {
                setI(n);
                setPlaying(false);
              }}
              aria-current={n === i ? 'step' : undefined}
            >
              <span className="flow-num">{n + 1}</span>
              <span className="flow-name">{s.t}</span>
            </button>
            {n < steps.length - 1 && (
              <span className="flow-link" aria-hidden>
                <span className="flow-fill" key={n === i ? `run-${i}` : 'idle'} />
              </span>
            )}
          </li>
        ))}
      </ol>

      <div className="flow-stage" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="label">
              Step {i + 1} of {steps.length}
            </span>
            <h4>{steps[i].t}</h4>
            <p>{steps[i].d}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
