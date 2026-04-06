/**
14.  Flatten a Nested Array  [5 Marks]
Write a function flattenArray(arr: any[]): number[] that flattens a one-level nested array.
Example:  flattenArray([1, [2, 3], 4])  →  [1, 2, 3, 4]

 */

function flattenArray(arr : any[]): number[] {
   let result : number[] = [];
   for(let i = 0; i < arr.length; i++){
    if(Array.isArray(arr[i])){
        for(let a of arr[i]){
            result.push(a);
        }
    }
    else {
        result.push(arr[i]);
    }
   }
   return result;
}
console.log(flattenArray([1,[2,3],4]));