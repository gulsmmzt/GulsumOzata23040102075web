const MAJOR_ARCANA = [
  '0 - The Fool',
  'I - The Magician',
  'II - The High Priestess',
  'III - The Empress',
  'IV - The Emperor',
  'V - The Hierophant',
  'VI - The Lovers',
  'VII - The Chariot',
  'VIII - Strength',
  'IX - The Hermit',
  'X - Wheel of Fortune',
  'XI - Justice',
  'XII - The Hanged Man',
  'XIII - Death',
  'XIV - Temperance',
  'XV - The Devil',
  'XVI - The Tower',
  'XVII - The Star',
  'XVIII - The Moon',
  'XIX - The Sun',
  'XX - Judgement',
  'XXI - The World'
];

const SUITS = ['Wands', 'Cups', 'Swords', 'Pentacles'];
const RANKS = [
  'Ace',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Page',
  'Knight',
  'Queen',
  'King'
];

const MINOR_ARCANA = SUITS.flatMap((suit) =>
  RANKS.map((rank) => `${rank} of ${suit}`)
);

export const TAROT_DECK_78 = [...MAJOR_ARCANA, ...MINOR_ARCANA].map((name, index) => ({
  id: index + 1,
  name,
  arcana: index < 22 ? 'Major Arcana' : 'Minor Arcana'
}));