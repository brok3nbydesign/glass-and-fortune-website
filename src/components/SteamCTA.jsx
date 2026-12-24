import {STEAM_URL, KIT_FORM_ID} from '../config.js';
import {FINAL_CTA} from '../data/content.js';
import {assetUrl} from '../assetUrl.js';
import Picture from './Picture.jsx';
import Reminder from './Reminder.jsx';
import WishlistButton from './WishlistButton.jsx';

export default function SteamCTA() {
  return (
    <section className="farewell" id="wishlist" aria-labelledby="final-title">
      <div className="wrap farewell-grid">
        <Picture className="farewell-tally" id="tally-new" widths={[240, 480]} sizes="(max-width: 900px) 30vw, 220px" alt="Tally, a small clockwork mouse" width="480" height="800" />
        <div className="farewell-copy">
          <img src={assetUrl('images/logo-520.webp')} alt="Glass & Fortune" width="520" height="234" loading="lazy" />
          <h2 id="final-title">{FINAL_CTA.title}</h2>
          <p>{FINAL_CTA.text}</p>
          {KIT_FORM_ID && !STEAM_URL ? <Reminder /> : <WishlistButton size="btn-large" />}
        </div>
        <Picture className="farewell-morrow" id="morrow-bow" widths={[420, 820]} sizes="(max-width: 900px) 56vw, 400px" alt="Morrow tipping his hat goodbye" width="820" height="1262" />
      </div>
    </section>
  );
}
