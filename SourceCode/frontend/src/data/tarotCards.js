const majorArcana = [
  "The Fool",
  "The Magician",
  "The High Priestess",
  "The Empress",
  "The Emperor",
  "The Hierophant",
  "The Lovers",
  "The Chariot",
  "Strength",
  "The Hermit",
  "Wheel of Fortune",
  "Justice",
  "The Hanged Man",
  "Death",
  "Temperance",
  "The Devil",
  "The Tower",
  "The Star",
  "The Moon",
  "The Sun",
  "Judgement",
  "The World"
]

const suits = {
  Wands: ["Ace", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Page", "Knight", "Queen", "King"],
  Cups: ["Ace", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Page", "Knight", "Queen", "King"],
  Swords: ["Ace", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Page", "Knight", "Queen", "King"],
  Pentacles: ["Ace", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Page", "Knight", "Queen", "King"]
}

function slugify(text) {
  return text.toLowerCase().replaceAll(" ", "-")
}

const cards = [
  ...majorArcana.map((name, index) => ({
    id: index,
    name,
    arcana: "Major Arcana",
    image: `/cards/${String(index).padStart(2, "0")}-${slugify(name)}.png`
  })),

  ...Object.entries(suits).flatMap(([suit, ranks]) =>
    ranks.map((rank, index) => {
      const id = 22 +
        Object.keys(suits).indexOf(suit) * 14 + index

      const name = `${rank} of ${suit}`

      return {
        id,
        name,
        arcana: "Minor Arcana",
        suit,
        image: `/cards/${String(id).padStart(2, "0")}-${slugify(name)}.png`
      }
    })
  )
]

export default cards
