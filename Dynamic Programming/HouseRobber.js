/* 
https://www.youtube.com/watch?v=VXqUQYGMnQg
You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, the only constraint stopping you from robbing each of them is that adjacent houses have security systems connected and it will automatically contact the police if two adjacent houses were broken into on the same night.

Given an integer array nums representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police.

 

Example 1:

Input: nums = [1,2,3,1]
Output: 4
Explanation: Rob house 1 (money = 1) and then rob house 3 (money = 3).
Total amount you can rob = 1 + 3 = 4.
Example 2:

Input: nums = [2,7,9,3,1]
Output: 12
Explanation: Rob house 1 (money = 2), rob house 3 (money = 9) and rob house 5 (money = 1).
Total amount you can rob = 2 + 9 + 1 = 12.
 

Constraints:

1 <= nums.length <= 100
0 <= nums[i] <= 400 */

/**
 * @param {number[]} nums
 * @return {number}
 */
/*
At each house, you have only two choices:

Rob the current house

Add current money to the best amount from 2 houses back.
maxVal[i-2] + nums[i]

Skip the current house

Keep the best amount from the previous house.
maxVal[i-1]
*/
var rob = function(nums) {
    if (nums.length === 1) return nums[0];

    // First house: if this is the Only option is to rob it
    let prev2 = nums[0];
    // Second house: Choose whichever house has more money
    let prev1 = Math.max(nums[0], nums[1]);
    // Start from third house
    for (let i = 2; i < nums.length; i++) {
        // suppose rob 3rd house(nums[i]) then you can  rob 1st as well. So check the 
        //max between 1+3 and 2
        let current = Math.max(prev2 + nums[i], prev1);

        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
};