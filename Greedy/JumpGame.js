/* Neetcode
https://www.youtube.com/watch?v=Gtugy3mRV-A
You are given an integer array nums. You are initially positioned at the array's first index, and each element in the array represents your maximum jump length at that position.

Return true if you can reach the last index, or false otherwise.

 

Example 1:

Input: nums = [2,3,1,1,4]
Output: true
Explanation: Jump 1 step from index 0 to 1, then 3 steps to the last index.
Example 2:

Input: nums = [3,2,1,0,4]
Output: false
Explanation: You will always arrive at index 3 no matter what. Its maximum jump length is 0, which makes it impossible to reach the last index.
 

Constraints:

1 <= nums.length <= 104
0 <= nums[i] <= 105 */

var canJump = function(nums) {
    let len= nums.length-1;
    //if second last is not 0 it will always reach the last number. So we will start the loop from second last and last is end. len-1 loop also works
    for(let i = len; 0<=i; i--){
        if((i+nums[i])>= len) len=i; // condition satisfies but needs to check if they can jump to this position from begining by reducing the goal and comparing
    }
    return len===0;
};
nums = [2,3,1,1,1,1,1,4,3,2,1,3]
console.log('Results=='+canJump(nums));