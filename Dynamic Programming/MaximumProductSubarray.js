/* 
https://www.youtube.com/watch?v=Y6B-7ZctiW8
Given an integer array nums, find a subarray that has the largest product, and return the product.

The test cases are generated so that the answer will fit in a 32-bit integer.

Example 1:

Input: nums = [2,3,-2,4]
Output: 6
Explanation: [2,3] has the largest product 6.
Example 2:

Input: nums = [-2,0,-1]
Output: 0
Explanation: The result cannot be 2, because [-2,-1] is not a subarray.
 

Constraints:

1 <= nums.length <= 2 * 104
-10 <= nums[i] <= 10
The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer. */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
   let [left,right,maxSum] = [1,1,nums[0]]
   const len=nums.length;
   for(let i=0; i<len ; i++){
    left = left == 0 ? 1 : left; //to avoid multiply by 0
    right = right == 0 ? 1 : right;

    left *= nums[i];
    right *= nums[len-1-i];
    maxSum= Math.max(maxSum, Math.max(left,right))

   }
    return maxSum;

};

const nums = [-2,-3,2,1,-5,2,3]
console.log(maxProduct(nums));