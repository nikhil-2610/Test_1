/**
3.  Count Vowels  [5 Marks]
Write a function countVowels(str: string): number that counts vowels (a, e, i, o, u) in a string.
Example:  countVowels("automation")  →  6

 */
function countVowels(str: string): number {
    const vowels = new Set(["a", "e", "i", "o", "u"]);
    let count = 0;

    for (const ch of str.toLowerCase()) {
        if (vowels.has(ch)) {
            count++;
        }
    }

    return count;
}

console.log(countVowels("automation"));