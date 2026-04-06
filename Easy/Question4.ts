/**
 4.  Largest Number in Array  [5 Marks] 

Write a function findLargest(nums: number[]): number that returns the largest number. 

Example:  findLargest([10, 5, 25])  →  25 
 */

function findLargest(nums : number[]) : number {
    let max = -Infinity;
    nums.forEach((value) => {
        if(value > max) max = value;
    });
    return max;
}

console.log(findLargest([10, 5, 25]));