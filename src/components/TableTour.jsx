/* The real table, with notes that light up the part they talk about. */
import {useState} from 'react';
import {play} from '../sound.js';
import {PAYOFF, TABLE_NOTES} from '../data/content.js';
import Picture from './Picture.jsx';

export default function TableTour() {
  const [on, setOn] = useState(-1);
  const box = TABLE_NOTES[on]?.box;
  const style = box && {
    '--x': `${box[0]}%`, '--y': `${box[1]}%`, '--w': `${box[2]}%`, '--h': `${box[3]}%`,
    '--cx': `${box[0] + box[2] / 2}%`, '--cy': `${box[1] + box[3] / 2}%`,
  };
  return (
    <section className="tour" id="table" aria-labelledby="tour-title">
      <div className="wrap wrap-wide tour-grid">
        <figure className={`screen tour-screen${box ? ' is-lit' : ''}`} style={style}>
          <div className="tour-zoom">
            <Picture id="screen-table" widths={[640, 1280, 1920]} sizes="(max-width: 1000px) 94vw, 940px" alt="The Glass & Fortune table: five glass dice on navy felt, set into a leather board laced with bronze cord" width="1920" height="1080" />
            <span className="tour-light" aria-hidden="true" />
          </div>
        </figure>
        <div className="tour-notes">
          <h2 id="tour-title">Everything you need, laced into the leather.</h2>
          <ul>
            {TABLE_NOTES.map((n, i) => (
              <li key={n.title}>
                <button type="button" aria-pressed={on === i} data-sound="none" onClick={() => { play(on === i ? 'drop' : 'pick', i); setOn(on === i ? -1 : i); }}>
                  <b>{n.title}</b><span>{n.text}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap payoff">
        <div className="prose">
          <h2>{PAYOFF.title}</h2>
          <p>{PAYOFF.text}</p>
        </div>
        <figure className="payoff-art">
          <Picture id={PAYOFF.image} widths={[640, 1060]} sizes="(max-width: 900px) 100vw, 760px" alt={PAYOFF.alt} width="1060" height="600" />
        </figure>
      </div>
    </section>
  );
}
