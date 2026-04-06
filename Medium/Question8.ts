/**
8.  Capitalize Each Word  [7 Marks] 

Write a function capitalizeWords(str: string): string that capitalizes the first letter of every word. 

Example:  capitalizeWords("hello world")  →  "Hello World" 
 */

// function capitalizeWords(str : string) : string {
//      let inputarray = str.split(" ");
//      for(let i = 0; i < inputarray.length; i++){
//         let wordArray = inputarray[i].split("");
//         wordArray[0] = wordArray[0].toUpperCase();
//         let str = wordArray.join("");
//         inputarray[i] = str;
//      }
//      return inputarray.join(" ");
// }
// console.log(capitalizeWords("hello world"));



// Optmized Version

function capitalizeWords(str: string): string {
    return str.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}

console.log(capitalizeWords("hello world"));