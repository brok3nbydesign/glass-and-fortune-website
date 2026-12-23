/* The names the game gives to five dice, best first, and the six colours in
   the order Tint moves through them. Names and rules are the game's own. */
export const COLOURS = ['Garnet', 'Cobalt', 'Jade', 'Amber', 'Violet', 'Sea Glass'];
export const NUMBER_WORDS = ['', 'one', 'two', 'three', 'four', 'five', 'six'];

export function nameHand(dice) {
  const counts = {};
  for (const d of dice) counts[d.value] = (counts[d.value] || 0) + 1;
  const groups = Object.values(counts).sort((a, b) => b - a);
  const colours = new Set(dice.map(d => d.colour)).size;
  const stained = colours === 1, spectrum = colours === 5;
  const values = dice.map(d => d.value).sort();
  const run = groups.length === 5 && values[4] - values[0] === 4;
  const dress = (name, tier) => ({
    name: stained ? `Stained ${name}` : spectrum ? `Spectrum ${name}` : name,
    tier: stained || spectrum ? (tier === 'poor' ? 'plain' : tier === 'plain' ? 'fine' : 'grand') : tier,
  });

  if (groups[0] === 5) return {name: stained ? 'Perfect Fortune' : spectrum ? 'Prismatic Five' : 'Five of Fortune', tier: 'grand'};
  if (groups[0] === 4) return dress('Fourfold', 'fine');
  if (groups[0] === 3 && groups[1] === 2) return dress('Full House', 'fine');
  if (run) return stained || spectrum ? dress('Run', 'fine') : {name: 'Glass Run', tier: 'fine'};
  if (groups[0] === 3) return dress('Triad', 'plain');
  if (groups[0] === 2 && groups[1] === 2) return dress('Twin Pair', 'plain');
  if (groups[0] === 2) return dress('Pair', 'poor');
  if (stained) return {name: 'Stained Flush', tier: 'fine'};
  if (spectrum) return {name: 'Full Spectrum', tier: 'plain'};
  return {name: 'Poor Omen', tier: 'poor'};
}

/* What makes the hand what it is, in the game's words */
export const HAND_MEANINGS = {
  'Perfect Fortune': 'Five matching numbers, all one colour.',
  'Prismatic Five': 'Five matching numbers in five different colours.',
  'Five of Fortune': 'All five dice show the same number.',
  Fourfold: 'Four dice show the same number.',
  'Full House': 'Three of one number and a pair of another.',
  Run: 'Five numbers in a row.',
  'Glass Run': 'Five numbers in a row.',
  Triad: 'Three dice show the same number.',
  'Twin Pair': 'Two separate pairs.',
  Pair: 'Two dice show the same number.',
  'Stained Flush': 'All five dice share one colour.',
  'Full Spectrum': 'Five different colours.',
  'Poor Omen': 'Nothing matches. Yet.',
};
export function explainHand(name) {
  if (HAND_MEANINGS[name]) return HAND_MEANINGS[name];
  const base = HAND_MEANINGS[name.replace(/^(Stained|Spectrum) /, '')];
  return base.replace(/\.$/, name.startsWith('Stained') ? ', all one colour.' : ', in five different colours.');
}

/* Opening rolls, each one or two changes away from something better. After
   these the dice are left to chance. */
const d = (colour, value) => ({colour, value});
export const OPENING_ROLLS = [
  [d(0, 5), d(1, 5), d(2, 5), d(3, 4), d(4, 2)],
  [d(2, 3), d(2, 3), d(1, 5), d(2, 5), d(2, 2)],
  [d(4, 1), d(4, 1), d(3, 1), d(4, 6), d(4, 1)],
  [d(0, 2), d(1, 3), d(2, 4), d(3, 5), d(3, 5)],
  [d(0, 6), d(5, 6), d(2, 6), d(3, 5), d(4, 5)],
];
const pick = n => Math.floor(Math.random() * n);
export const randomDie = () => ({colour: pick(6), value: 1 + pick(6)});
export const randomRoll = () => Array.from({length: 5}, randomDie);
