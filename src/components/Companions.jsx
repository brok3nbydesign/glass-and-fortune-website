import {COMPANIONS} from '../data/content.js';
import Picture from './Picture.jsx';
import WishlistButton from './WishlistButton.jsx';

export default function Companions() {
  return (
    <section className="companions leather" id="companions" aria-labelledby="companions-title">
      <div className="wrap">
        <div className="felt companions-felt">
          <Picture className="companions-owl" id="ambrose" widths={[540]} sizes="(max-width: 900px) 80vw, 440px" alt="Ambrose the Owl in a brown tailcoat and cravat, wings folded" width="540" height="520" />
          <div className="prose">
            <h2 id="companions-title">{COMPANIONS.title}</h2>
            <p>{COMPANIONS.text}</p>
            <ul className="faces" aria-label="Some of the companions">
              {COMPANIONS.faces.map((f, i) => (
                <li key={f} role="img" aria-label={f} style={{backgroundPosition: `${i * 100 / (COMPANIONS.faces.length - 1)}% 0`}} />
              ))}
            </ul>
            <div className="companions-cta">
              <WishlistButton />
              <span>{COMPANIONS.cta}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
