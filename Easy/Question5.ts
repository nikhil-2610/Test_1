/**
 5.  Factors of a Number  [5 Marks] 

Write a function getFactors(n: number): number[] that returns all factors of n. 

Example:  getFactors(10)  →  [1, 2, 5, 10] 
 */

function getFactors(n : number) : number[]{
    let result = [];
    for(let i = 1; i <= n; i++){
      if(n % i === 0) result.push(i);
    }
    return result;
}
console.log(getFactors(10));