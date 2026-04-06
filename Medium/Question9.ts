/**
 9.  Character Frequency  [7 Marks]
Write a function charFrequency(str: string): object that returns how many times each character appears.
Example:  charFrequency("aab")  →  { a: 2, b: 1 }

 */

function charFrequency(str : string) : object {
       let result : {[key : string] : number} = {};
       for(let char of str){
          if(result[char]){
            result[char]++;
          } else {
            result[char] = 1;
          }
       }
       return result;
}
console.log(charFrequency("aab"));