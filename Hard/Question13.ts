/**
 13.  First Non-Repeating Character  [5 Marks]
Write a function firstUnique(str: string): string that returns the first character that does not repeat.
Example:  firstUnique("aabbc")  →  "c"   |   firstUnique("abcd")  →  "a"

 */


function firstUnique(str : string) : string {
  let frequency = new Array(256).fill(0);

  for(let i = 0; i < str.length; i++){
    frequency[str.charCodeAt(i)]++;
  }
 for(let i = 0; i < str.length; i++){
    if(frequency[str.charCodeAt(i)] === 1){
        return str[i];
    }
 }
  return " ";
}

console.log(firstUnique("aabbc"));