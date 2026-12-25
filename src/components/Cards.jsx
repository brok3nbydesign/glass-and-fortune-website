/* A sealed pack from the game. Open it and the cards deal themselves out;
   pick one to bring it forward. */
import {useRef, useState} from 'react';
import {play} from '../sound.js';
import {CARDS} from '../data/content.js';
import {assetUrl} from '../assetUrl.js';
import Picture from './Picture.jsx';

export default function Cards() {
  const [open, setOpen] = useState(false);
  const [front, setFront] = useState(-1);
  const cards = useRef();
  const breakSeal = () => {
    play('seal');
    setOpen(true);
    /* the button that was pressed is gone now, so move on to the cards */
    requestAnimationFrame(() => cards.current?.querySelector('button')?.focus({preventScroll: true}));
  };
  const chosen = CARDS.list[front];

  return (
    <section className="cards" id="cards" aria-labelledby="cards-title">
      <div className="wrap wrap-wide cards-grid">
        <div className="prose cards-copy">
          <h2 id="cards-title">{CARDS.title}</h2>
          <p>{CARDS.text}</p>
        </div>
        <div className={`pack-stage${open ? ' is-open' : ''}`}>
          <ul className="dealt" ref={cards} aria-label="Cards in this pack">
            {CARDS.list.map((c, i) => (
              <li key={c.id} style={{'--n': i - 2.5, '--col': i % 3 - 1, '--row': Math.floor(i / 3)}} className={front === i ? 'is-front' : ''}>
                <button type="button" tabIndex={open ? 0 : -1} aria-hidden={!open} aria-pressed={front === i} aria-label={`${c.name}, a ${c.kind}`} data-sound="none" onClick={() => { play(front === i ? 'flick' : 'card', i); setFront(front === i ? -1 : i); }}>
                  <Picture id={`card-${c.id}`} widths={[280, 560]} sizes="(max-width: 700px) 38vw, 240px" alt="" width="560" height="840" />
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="pack" data-sound="none" onClick={breakSeal} disabled={open} aria-label={CARDS.button}>
            <img src={assetUrl('images/pack-330.webp')} alt="" width="330" height="444" loading="lazy" />
            <span className="btn btn-bronze" aria-hidden="true">{CARDS.button}</span>
          </button>
          <p className="pack-note" aria-live="polite">
            {open && (chosen ? `${chosen.name}. ${chosen.kind === 'Curio' ? 'A Curio, spent when you play it.' : 'A Charm, working for you all evening.'}` : CARDS.opened)}
          </p>
        </div>
        <Picture className="cards-morrow" id="morrow-point" widths={[420, 820]} sizes="(max-width: 900px) 50vw, 380px" alt="Morrow with his pointer, directing your attention to the cards" width="820" height="1269" />
      </div>
    </section>
  );
}
