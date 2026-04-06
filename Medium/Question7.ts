/**
7.  Remove Duplicates  [7 Marks]
Write a function removeDuplicates(arr: number[]): number[] that returns the array without duplicate values.
Example:  removeDuplicates([1, 2, 2, 3, 3])  →  [1, 2, 3]

 */

function removeDuplicates(arr : number[]) : number[] {
    let set = new Set<number>;
   for(let a of arr){
    set.add(a);
   }
   let result : number[] = [];
   for(let a  of set){
    result.push(a);
   }
   return result;
}
console.log(removeDuplicates([1, 2, 2, 3, 3]));