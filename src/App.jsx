import {useEffect} from 'react';
import {TRAILER_YOUTUBE_ID} from './config.js';
import {openAtLink} from './open-at-link.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import GameOverview from './components/GameOverview.jsx';
import BendTable from './components/BendTable.jsx';
import TableTour from './components/TableTour.jsx';
import Cards from './components/Cards.jsx';
import Evening from './components/Evening.jsx';
import Companions from './components/Companions.jsx';
import Trailer from './components/Trailer.jsx';
import Gallery from './components/Gallery.jsx';
import SteamCTA from './components/SteamCTA.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  useEffect(openAtLink, []);
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <GameOverview />
        <BendTable />
        <TableTour />
        <Cards />
        <Evening />
        <Companions />
        {TRAILER_YOUTUBE_ID && <Trailer />}
        <Gallery />
        <SteamCTA />
      </main>
      <Footer />
    </>
  );
}
