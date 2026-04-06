/**
2.  Reverse a String  [5 Marks] 

Write a function reverseString(str: string): string that reverses the given string. 

Example:  reverseString("playwright")  →  "thgirwyalp" 

 */

function reverseString(str : string) : string {
    if(str.length === 0) return "";
    let reverse = "";
    str = str.toLowerCase();
    for(let i = str.length - 1; i >= 0; i--) reverse += str[i];
    return reverse;
}

console.log(reverseString("playwright"));