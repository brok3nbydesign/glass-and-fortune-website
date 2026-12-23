import {ABOUT} from '../data/content.js';
import InteractiveDice from './InteractiveDice.jsx';

export default function GameOverview() {
  return (
    <section className="game leather" id="game" aria-labelledby="game-title">
      <div className="wrap game-grid">
        <div className="prose">
          <h2 id="game-title">{ABOUT.title}</h2>
          {ABOUT.paragraphs.map(p => <p key={p}>{p}</p>)}
          <p className="game-mat-note">{ABOUT.mat}</p>
        </div>
        <InteractiveDice />
      </div>
    </section>
  );
}
