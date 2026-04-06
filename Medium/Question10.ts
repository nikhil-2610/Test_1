/**
 10.  Second Largest Number  [7 Marks] 

Write a function secondLargest(nums: number[]): number that returns the second largest unique number. 

Example:  secondLargest([10, 20, 5])  →  10 
 */


function secondLargest(nums : number[]) : number {
   let firstMax = -Infinity;
   let secondMax = firstMax;

   for(let i = 0; i < nums.length; i++){
    if(nums[i] > firstMax){
        secondMax = firstMax;
        firstMax = nums[i];
    } else if(nums[i]!==firstMax && nums[i] > secondMax){
        secondMax = nums[i];
    }
   }
   return secondMax;
}
console.log(secondLargest([10,20,5]));