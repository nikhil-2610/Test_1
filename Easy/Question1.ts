/**
 1.  Check Even or Odd  [5 Marks] 

Write a function isEvenOrOdd(n: number): string that returns "Even" or "Odd". 

Example:  isEvenOrOdd(4)  →  "Even"   |   isEvenOrOdd(7)  →  "Odd" 

 
 */

function isEvenOrOdd(num : number) : string{
    if(num % 2 === 0) return "Even";
    else return "Odd";
}

console.log(isEvenOrOdd(-2));