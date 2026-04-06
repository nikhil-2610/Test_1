/**
16.  Longest Word in a Sentence  [5 Marks] 

Write a function longestWord(sentence: string): string that returns the longest word in the given sentence. 

Example:  longestWord("I love TypeScript")  →  "TypeScript" 
 */

function longestWord(sentence : string) : string {
    let str! : string;
    let maxCount = 0;
    let word_sentence = sentence.split(" ");
    for(let i = 0; i < word_sentence.length; i++){
      let length = word_sentence[i].length;
      if(length > maxCount){
          maxCount = length;
          str = word_sentence[i];
      }
    }
    return str;
}
console.log(longestWord("I Love TypeScript"));