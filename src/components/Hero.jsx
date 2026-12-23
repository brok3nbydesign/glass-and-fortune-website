import {HERO} from '../data/content.js';
import {TRAILER_YOUTUBE_ID} from '../config.js';
import {assetUrl} from '../assetUrl.js';
import WishlistButton from './WishlistButton.jsx';

const set = (id, widths) => widths.map(w => `${assetUrl(`images/${id}-${w}.webp`)} ${w}w`).join(', ');

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <picture className="hero-room">
        <source media="(max-width: 900px)" srcSet={set('room-tall', [780, 1170])} sizes="100vw" />
        <img
          src={assetUrl('images/room-1920.webp')}
          srcSet={set('room', [1280, 1920, 2880])}
          sizes="100vw"
          width="1920"
          height="1292"
          alt="Morrow, a cat in a beaked mask and top hat, and Tally, a clockwork mouse, waiting at a round table with five glowing glass dice"
          fetchPriority="high"
        />
      </picture>
      <div className="hero-copy">
        <h1 id="hero-title" className="hero-logo">
          <img
            src={assetUrl('images/logo-900.webp')}
            srcSet={set('logo', [520, 900])}
            sizes="(max-width: 900px) 84vw, 500px"
            width="900"
            height="405"
            alt="Glass & Fortune"
            fetchPriority="high"
          />
        </h1>
        <p className="hero-tagline">{HERO.tagline.map(t => [<span key={t}>{t}</span>, ' '])}</p>
        <p className="hero-description">{HERO.description}</p>
        <div className="hero-actions">
          <WishlistButton size="btn-large" />
          <a className="btn btn-dark btn-large" href={TRAILER_YOUTUBE_ID ? '#trailer' : '#how-to-play'}>
            {TRAILER_YOUTUBE_ID ? 'Watch the trailer' : 'Play a hand'}
          </a>
        </div>
      </div>
    </section>
  );
}
