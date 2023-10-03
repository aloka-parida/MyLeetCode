/* https://www.youtube.com/watch?v=mwDKqAVVr6c
Given an integer array nums sorted in non-decreasing order, return an array of the squares of each number sorted in non-decreasing order.

 

Example 1:

Input: nums = [-4,-1,0,3,10]
Output: [0,1,9,16,100]
Explanation: After squaring, the array becomes [16,1,0,9,100].
After sorting, it becomes [0,1,9,16,100].
Example 2:

Input: nums = [-7,-3,2,3,11]
Output: [4,9,9,49,121]
 

Constraints:

1 <= nums.length <= 104
-104 <= nums[i] <= 104
nums is sorted in non-decreasing order.
 

Follow up: Squaring each element and sorting the new array is very trivial, could you find an O(n) solution using a different approach? */

function sortedSquaredArray(array) {
    // Write your code here.
    let left =0;
    let right=array.length-1
    let ResIdx=array.length-1
    const arrResult = new Array(array.length).fill(0)
  
    while(left<=right)
      {
        leftsqVal=Math.pow(array[left],2)
        rightsqVal=Math.pow(array[right],2)
        //console.log('leftsqVal'+ leftsqVal)
        //console.log('rightsqVal'+ rightsqVal)
        if(leftsqVal<rightsqVal){ 
          arrResult[ResIdx]=rightsqVal; // Max value to be updated from the end of array
          right--
        }
        else{
          arrResult[ResIdx]=leftsqVal; // If left value is greater
          left++
        }
          ResIdx--  // reduce the result array index to store the next bigger value
      }
    return arrResult;
  }
  