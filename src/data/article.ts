/** "a" or "an" before a word, by its first sound. Vowel letters A, E, I, O take "an"; U stays "a" (a Utah practice). */
export const an = (word: string) => (/^[aeio]/i.test(word.trim()) ? 'an' : 'a');
export const An = (word: string) => (an(word) === 'an' ? 'An' : 'A');
