/* A playable hand: five dice, three Favour, the game's three ways to change
   a die, and the game's own names for what comes out. No score is shown;
   the numbers belong to the game. */
import {useRef, useState} from 'react';
import {play} from '../sound.js';
import {BEND, STEPS} from '../data/content.js';
import {COLOURS, OPENING_ROLLS, explainHand, nameHand, randomDie, randomRoll} from '../data/hands.js';

const FAVOUR = 3;
const deal = n => (OPENING_ROLLS[n] || randomRoll()).map((die, i) => ({...die, fx: 'roll', tick: n * 100 + i}));

const ACTIONS = [
  {id: 'turn', label: 'Turn', help: 'next number'},
  {id: 'tint', label: 'Tint', help: 'next colour'},
  {id: 'recast', label: 'Recast', help: 'roll it again'},
];

function change(die, action) {
  const tick = die.tick + 1000;
  if (action === 'turn') return {...die, value: die.value % 6 + 1, fx: 'turn', tick};
  if (action === 'tint') return {...die, colour: (die.colour + 1) % 6, fx: 'tint', tick};
  return {...randomDie(), fx: 'recast', tick};
}

export default function BendTable() {
  const [round, setRound] = useState(0);
  const [dice, setDice] = useState(() => deal(0));
  const [picked, setPicked] = useState(-1);
  const [favour, setFavour] = useState(FAVOUR);
  const [cast, setCast] = useState(null);
  const castButton = useRef();
  const hand = nameHand(dice);

  const bend = action => {
    play(action, picked);
    setDice(list => list.map((die, i) => (i === picked ? change(die, action) : die)));
    setFavour(f => f - 1);
  };
  const castHand = () => {
    play('cast', hand.tier);
    const lines = BEND.lines[hand.tier];
    setCast({line: lines[round % lines.length]});
    setPicked(-1);
  };
  const again = () => {
    play('deal');
    setRound(round + 1);
    setDice(deal(round + 1));
    setFavour(FAVOUR);
    setPicked(-1);
    setCast(null);
    castButton.current?.focus({preventScroll: true});
  };

  const hint = cast ? cast.line
    : favour === 0 ? BEND.spent
    : picked >= 0 ? BEND.picked
    : round === 0 && favour === FAVOUR ? BEND.firstHint : BEND.hint;

  return (
    <section className="bend leather" id="how-to-play" aria-labelledby="bend-title">
      <div className="wrap">
        <header className="bend-head">
          <h2 id="bend-title">{BEND.title}</h2>
          <p>{BEND.intro}</p>
        </header>

        <div className={`board${cast ? ` is-cast tier-${hand.tier}` : ''}`}>
          <div className="felt board-felt">
            <div className="bend-dice" role="group" aria-label="Your five dice">
              {dice.map((die, i) => (
                <button
                  key={i}
                  type="button"
                  className="glass-die"
                  aria-pressed={picked === i}
                  aria-label={`${COLOURS[die.colour]} ${die.value}`}
                  disabled={!!cast || favour === 0}
                  data-sound="none"
                  onClick={() => { play(picked === i ? 'drop' : 'pick', i); setPicked(picked === i ? -1 : i); }}
                  style={{'--i': i}}
                >
                  <span className="glass-die-name" aria-hidden="true">{COLOURS[die.colour]} <b>{die.value}</b></span>
                  <span
                    key={die.tick}
                    className={`glass-die-art fx-${die.fx}`}
                    style={{backgroundPosition: `${(die.value - 1) * 20}% ${die.colour * 20}%`}}
                  />
                </button>
              ))}
            </div>
            <p className={`bend-hint${cast ? ' is-morrow' : ''}`} aria-live="polite">{hint}</p>
          </div>

          <div className="bend-actions">
            {ACTIONS.map(a => (
              <button key={a.id} type="button" className={`plate plate-${a.id}`} data-sound="none" disabled={picked < 0 || favour === 0 || !!cast} onClick={() => bend(a.id)}>
                <b>{a.label}</b><span>{a.help}</span>
              </button>
            ))}
          </div>

          <div className="bend-result">
            <div className="bend-hand" aria-live="polite">
              <span className="bend-hand-label">{cast ? 'You cast' : 'Current hand'}</span>
              <strong key={hand.name}>{hand.name}</strong>
              <span className="bend-hand-why">{explainHand(hand.name)}</span>
            </div>
            <div className="bend-favour" role="img" aria-label={`${favour} Favour left`}>
              <span>Favour</span>
              {Array.from({length: FAVOUR}, (_, i) => <i key={i} className={i < favour ? 'is-lit' : ''} />)}
            </div>
            <button ref={castButton} type="button" className="btn btn-bronze" data-sound="none" onClick={cast ? again : castHand}>
              {cast ? 'Roll again' : 'Cast this hand'}
            </button>
          </div>
        </div>

        <ol className="steps">
          {STEPS.map(s => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}
        </ol>
      </div>
    </section>
  );
}
