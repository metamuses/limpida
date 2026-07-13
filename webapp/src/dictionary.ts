import dictionaryText from './dictionary.txt?raw';

// Not standard Italian dictionary words, but weak/guessable regardless
// (proper nouns, brand names, common passwords) — kept on top of the wordlist.
const extraWords = [
  "password", "1234", "luca", "mario", "admin", "qwerty",
  "napoli", "juve", "inter", "milan", "gatto", "papa", "juventus",
];

export const commonWords = [
  ...new Set([
    ...dictionaryText.split('\n').map(word => word.trim()).filter(Boolean),
    ...extraWords,
  ]),
];
