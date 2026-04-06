/**
15.  Group Words by Length  [5 Marks]
Write a function groupByLength(words: string[]): object that groups words by their character length.
Example:  groupByLength(["hi", "cat", "dog", "go"])  →  { 2: ["hi", "go"], 3: ["cat", "dog"] }

 */

function groupByLength(words: string[]): { [key: number]: string[] } {
    const result: { [key: number]: string[] } = {};

    for (const word of words) {
        const len = word.length;

        if (!result[len]) {
            result[len] = [];
        }

        result[len].push(word);
    }

    return result;
}
console.log(groupByLength(["hi", "cat", "dog", "go"]));