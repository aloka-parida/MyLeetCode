/**
 * https://www.youtube.com/watch?v=G9zKmhybKBM&t=426s
 * Neetcode implementation explained without using arrays for extra space O(1) memory complexity
 * Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i].

The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer.

You must write an algorithm that runs in O(n) time and without using the division operation.
Example 1:
Input: nums = [1,2,3,4]
1  1  2  6
24 12 4  1

Output: [24,12,8,6]
Example 2:
Input: nums = [-1,1,0,-3,3]
Output: [0,0,9,0,0]
Constraints:
2 <= nums.length <= 105
-30 <= nums[i] <= 30
The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer.

Follow up: Can you solve the problem in O(1) extra space complexity? (The output array does not count as extra space for space complexity analysis.)
 * @param {number[]} nums
 * @return {number[]}
 */
var productExceptSelf = function(nums) {
    let [prefix,postfix]=[1,1]; //Left start, right start
    const arrResult =[];
    const len=nums.length;
  
    for (let i = 0; i < nums.length; i++) { // 1,1,2,6
        arrResult[i] = prefix;
        prefix *= nums[i];
    }
    console.log(arrResult); 
    for(let i=len-2; i>=0; i--){ // 1  4,12,24,24  -->
        postfix *=  nums[i+1];  //start from last element multiply with result previous, result last will be same as multiplies by 1
        arrResult[i] *= postfix;  // 6*1, 2*4, 1*12, 1*24
       
    }
    console.log(arrResult);
    return arrResult;
};
const nums=[1,2,3,4];
productExceptSelf(nums);