import { motion, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { profile } from '../data/content';
import { Reveal, Ribbon, RollText, useBoxProgress } from './ui';

/**
 * The statement after the hero: a very large two-line title, the short profile summary and
 * a link to the projects, with a ribbon line that draws itself behind them.
 */
export default function Statement({ onNavigate, reduced }: { onNavigate: (id: string) => void; reduced: boolean }) {
  const topRef = useRef<HTMLDivElement>(null);

  // The two title lines drift toward each other as they come up the screen
  const title = useBoxProgress(topRef, ({ top, height, vh }) => [top - vh, top + height * 0.3]);
  const x1 = useTransform(title, [0, 1], ['-7%', '0%']);
  const x2 = useTransform(title, [0, 1], ['7%', '0%']);

  return (
    <section className="statement" id="intro">
      <Ribbon
        className="r-statement"
        tone="blue"
        reduced={reduced}
        from={0.72}
        to={0.08}
        points={[
          [-0.06, 0.03],
          [0.16, 0.12],
          [0.29, 0.32],
          [0.32, 0.58],
          [0.28, 0.84],
          [0.14, 0.93],
          [0.02, 0.84],
          [0.01, 0.68],
          [0.13, 0.58],
          [0.25, 0.61],
        ]}
      />
      <div className="statement-top" ref={topRef}>
        <div className="container">
          <div className="statement-title" aria-label="Beyond the notebook, built to deploy">
            <motion.span style={reduced ? undefined : { x: x1 }} aria-hidden>
              Beyond the notebook,
            </motion.span>
            <motion.span style={reduced ? undefined : { x: x2 }} aria-hidden>
              built to deploy
            </motion.span>
          </div>
        </div>
      </div>

      <div className="container statement-lead">
        <Reveal className="statement-desc">
          <p>{profile.summary}</p>
          <a
            href="#projects"
            className="pill roll-host cta dark"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('projects');
            }}
          >
            <span className="dot" />
            <RollText text="See the projects" />
            <ArrowRight className="pill-arrow at-end" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
