/* Website copy. Every claim here is checked against the game itself
   (runtime/fortune-engine.js and fortune-rules.js in the game folder).
   Edit the words freely; keep the facts true to the build you ship. */

export const HERO = {
  tagline: ['Bend the roll.', 'Build the hand.', 'Cheat fate.'],
  description:
    'A roguelike dice game in a candlelit parlour. Roll five glass dice, change what they say, and talk your way through twelve Readings with a cat who has seen every trick.',
  invitation: 'Go on. Pick it up.',
};

export const ABOUT = {
  title: 'Fortune can be persuaded.',
  paragraphs: [
    'Every die on Morrow’s table carries a number and a colour, and both of them count. Match the numbers, chase a run, stain the whole hand one colour, or get five colours that never repeat.',
    'The roll is only where it starts. Before you cast, you may bend it, one careful change at a time, until bad luck looks a lot like a plan.',
  ],
  mat: 'This one came off the table. Drag it, throw it, try to lose it.',
};

/* The table you can try. `colour` counts along the Tint order in hands.js. */
export const BEND = {
  title: 'Bend a roll yourself.',
  intro: 'You have three Favour. Pick a die, change it, and watch the hand change its name.',
  firstHint: 'Try this: pick the Amber four, then press Turn.',
  hint: 'Pick a die to bend it, or cast what you have.',
  picked: 'Now change it, or pick another.',
  spent: 'No Favour left. Time to cast.',
  /* What Morrow says when you cast: best hands first */
  lines: {
    grand: ['I had a speech prepared for when that happened. I have forgotten it.', 'Do not look so innocent. I saw what you did.'],
    fine: ['That will do very nicely.', 'Better than it was. That is the whole trick.'],
    plain: ['Respectable. The dice have had worse company.', 'It will hold. Lean on it gently.'],
    poor: ['We shall call that a warm-up.', 'Tally has written it down very small.'],
  },
};

export const STEPS = [
  {title: 'Roll', text: 'Five glass dice, each with a number and one of six colours.'},
  {title: 'Bend', text: 'Spend Favour to turn a number, tint a colour, or recast a die and hope.'},
  {title: 'Cast', text: 'Score the hand. Your Charms and Curios pile on, one after another.'},
  {title: 'Survive', text: 'Reach the target before your casts run out and the next Reading opens.'},
];

/* `box` is the part of the screenshot each note lights up: left, top, width
   and height, in per cent. */
export const TABLE_NOTES = [
  {title: 'The target', text: 'Every Reading asks for more than the last one did.', box: [23.4, 15.6, 53.4, 9]},
  {title: 'The Table Rule', text: 'Each Reading brings its own, and it can turn a safe plan sour.', box: [85, 6, 14.4, 17.6]},
  {title: 'Your Charms', text: 'Lasting powers that reward the patterns you chase. Some grow as they go.', box: [0.8, 25.4, 13.4, 37.4]},
  {title: 'Your Curios', text: 'One-use tricks for the moment it all goes wrong.', box: [8, 79, 21, 17.4]},
  {title: 'The hand you hold', text: 'Always named, always added up before you commit.', box: [27.7, 61.6, 44.4, 13.6]},
];

export const CARDS = {
  title: 'Break the seal.',
  text: 'Card packs fill your collection with Charms and Curios, and everything you pull can turn up in your next fortune. The fun is in finding two that were never meant to meet.',
  button: 'Open the pack',
  opened: 'Yours to keep. Pick a card for a closer look.',
  /* Kind and name as printed on the card */
  list: [
    {id: 'velvet-glove', name: 'Velvet Glove', kind: 'Curio'},
    {id: 'rainbow-thread', name: 'Rainbow Thread', kind: 'Charm'},
    {id: 'hush-bell', name: 'Hush Bell', kind: 'Charm'},
    {id: 'monochrome-moth', name: 'Monochrome Moth', kind: 'Charm'},
    {id: 'lucky-cup', name: 'Lucky Cup', kind: 'Curio'},
    {id: 'hourglass', name: 'Hourglass', kind: 'Curio'},
  ],
};

export const PAYOFF = {
  title: 'Then the whole table answers.',
  text: 'Cast, and the score climbs one card at a time: first the hand, then every Charm that recognises it, each with its own flash of light and a rising glass note.',
  image: 'payoff',
  alt: 'A cast being scored: a Spectrum Fourfold followed by the five bonuses it set off, for a total of 2,081',
};

export const MORROW = {
  title: 'Morrow would like a word.',
  paragraphs: [
    'He is a cat, a dealer and a gentleman, probably in that order. He keeps the table, remarks on your choices, and between Readings he is open to offers.',
    'Trade him a card you have outgrown, pick through the Curio Cabinet, then sit back down. Tally, the clockwork mouse, keeps the figures and is never wrong about them.',
  ],
};

export const LEDGER = {
  title: 'Twelve Readings, written in his book.',
  text: 'From First Omen to The Last Light, each Reading has its own name and its own temper. Clear one and Morrow presses his seal beside it. Fail one and the evening ends there.',
  alt: 'Morrow’s Ledger, an open book listing the twelve Readings, with red wax seals beside the ones already cleared and an owl’s portrait on the facing page',
};

export const COMPANIONS = {
  title: 'Choose who sits beside you.',
  text: 'Nobody should face fate alone. Bring a companion to the table and the evening bends to suit their character. Ambrose plays it straight. The others have ideas.',
  cta: 'There is a chair waiting.',
  /* In the order they stand on the game's own screen */
  faces: ['owl', 'otter', 'tortoise', 'magpie', 'raccoon', 'hare', 'chameleon', 'fox', 'peacock', 'squirrel', 'mole', 'octopus'],
};

export const GALLERY = [
  {id: 'screen-table', caption: 'A Spectrum Fourfold, ready to cast', alt: 'Gameplay: five glass dice in five colours on navy felt set into a leather table, with Charms at both sides and Curios along the bottom'},
  {id: 'screen-bend', caption: 'Choosing which die to tint', alt: 'The Amber die picked out, with the Tint order shown above the dice and the Turn, Tint and Recast buttons lit below'},
  {id: 'screen-scoring', caption: 'A Charm joins the score', alt: 'The Tuning Fork card glowing in the middle of the screen as it adds to the score'},
  {id: 'screen-cards', caption: 'Fresh from the pack', alt: 'Three new cards, Dye Pot, Mosaic Tongs and Twin Clasp, laid out beside Morrow and his pointer'},
  {id: 'screen-trade', caption: 'Across Morrow’s table', alt: 'Morrow seated in a red velvet chair by candlelight, with a hand of cards laid out for a trade'},
  {id: 'screen-cabinet', caption: 'The Curio Cabinet', alt: 'The Curio Cabinet between Readings, with Lucky Cup on top of the deck and Morrow standing by'},
  {id: 'screen-late', caption: 'Five sixes, five colours', alt: 'Reading ten: five sixes in five different colours, a hand called Prismatic Five'},
  {id: 'screen-companions', caption: 'Pick your companion', alt: 'Ambrose the Owl standing under a bronze arch, with a row of other animal companions waiting below'},
];

/* Shown when the die settles. Two per face so a repeat throw reads fresh.
   No face is better than another: the die is a toy, so the lines are about
   the glass and the throw, never about winning or fortune. */
export const RESULT_LINES = {
  1: ['A one. Throw it again, it won’t break.', 'A one. It doesn’t mind being thrown.'],
  2: ['A two. Pick it up again.', 'A two. Try a harder throw.'],
  3: ['A three. Hold it up to the light.', 'A three. Bounce it off a rail.'],
  4: ['A four. Try a gentler throw.', 'A four. Spin it as you let go.'],
  5: ['A five. Roll it along the velvet.', 'A five. Throw it from a corner.'],
  6: ['A six. Throw it again.', 'A six. Watch the light move through it.'],
};

/* Morrow speaks only around the die. `file` is the recording in
   public/audio/voice; the text is also shown, so a muted or still-silent
   visitor reads the same line. A line with no file is text only.
   The full list, with recording notes, is in MORROW_SITE_LINES.md. */
export const MORROW_SITE = {
  invite: [
    {file: 'site_morrow_invite_01', text: 'Go on. Pick it up. It doesn’t bite.'},
    {file: 'site_morrow_invite_02', text: 'You may pick it up, you know. That is what it’s for.'},
  ],
  firstPickup: {file: 'site_morrow_first_pickup', text: 'There. Now throw it. Gently, or not. The table has seen worse.'},
  landed: [
    {file: 'site_morrow_landed_01', text: 'No prophecy. Just a very good throw.'},
    {file: 'site_morrow_landed_02', text: 'It landed. Glass usually does, eventually.'},
    {file: 'site_morrow_landed_03', text: 'Again, if you like. It never tires of it.'},
    {file: 'site_morrow_landed_04', text: 'Tally wrote that down. I have no idea why.'},
  ],
  hardThrow: {file: 'site_morrow_hard_throw', text: 'Gently. That is the only one I brought.'},
  manyThrows: {file: 'site_morrow_many_throws', text: 'Still throwing? The real table has five of these, and a great deal more mischief.'},
  /* Shown when the die comes to rest leaning on a rail, no face up. The
     physics is left to decide that, so now and then it happens. */
  cocked: {text: 'Cocked against the rail. That one doesn’t count — throw it again.'},
  /* Not recorded yet: shown as text when the die is dropped off the mat. */
  dropped: {text: 'That is not the mat. Shall I fetch it?'},
};

export const FINAL_CTA = {
  title: 'The table is waiting.',
  text: 'Glass & Fortune is coming to Steam. Morrow says he will leave a candle in the window.',
};

/* The email sign-up in the last section (shown once KIT_FORM_ID is set). */
export const REMINDER = {
  link: 'Get the Steam reminder',
  label: 'Leave your email and get a note when the Steam page opens, and another on launch day.',
  button: 'Remind me',
  sending: 'Sending…',
  doneTitle: 'One more step.',
  done: 'Open the email that was just sent to you and press the button to confirm. Not in your inbox? Check spam and your other folders, or search for “Glass\u00a0&\u00a0Fortune”.',
  error: 'That address didn’t go through. Check the spelling and try again.',
  privacyTitle: 'How your email is used',
  privacy: 'Your address is used to send you two emails: one when the Glass & Fortune page opens on Steam and one on launch day. Before those, you get one to confirm it’s really you. It is never sold.',
};
