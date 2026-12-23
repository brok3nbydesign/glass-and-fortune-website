import {LEDGER, MORROW} from '../data/content.js';
import Picture from './Picture.jsx';

export default function Evening() {
  return (
    <section className="evening" id="morrow" aria-labelledby="morrow-title">
      <div className="evening-morrow">
        <Picture id="morrow-seated" widths={[920]} sizes="(max-width: 900px) 100vw, 1100px" alt="Morrow leaning across his table in a red velvet chair, in a beaked mask, round spectacles and a hat set with five coloured gems" width="920" height="600" />
        <div className="wrap">
          <div className="prose">
            <h2 id="morrow-title">{MORROW.title}</h2>
            {MORROW.paragraphs.map(p => <p key={p}>{p}</p>)}
          </div>
        </div>
      </div>
      <div className="wrap ledger">
        <figure className="screen">
          <Picture id="screen-ledger" widths={[640, 1280, 1920]} sizes="(max-width: 1200px) 94vw, 1120px" alt={LEDGER.alt} width="1920" height="1080" />
        </figure>
        <div className="ledger-copy">
          <h2>{LEDGER.title}</h2>
          <p>{LEDGER.text}</p>
        </div>
      </div>
    </section>
  );
}
