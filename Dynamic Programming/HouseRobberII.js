/* 
https://www.youtube.com/watch?v=ucmqYGVGQK8
You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed. All houses at this place are arranged in a circle. That means the first house is the neighbor of the last one. Meanwhile, adjacent houses have a security system connected, and it will automatically contact the police if two adjacent houses were broken into on the same night.

Given an integer array nums representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police.

 

Example 1:

Input: nums = [2,3,2]
Output: 3
Explanation: You cannot rob house 1 (money = 2) and then rob house 3 (money = 2), because they are adjacent houses.
Example 2:

Input: nums = [1,2,3,1]
Output: 4
Explanation: Rob house 1 (money = 1) and then rob house 3 (money = 3).
Total amount you can rob = 1 + 3 = 4.
Example 3:

Input: nums = [1,2,3]
Output: 3
 

Constraints:

1 <= nums.length <= 100
0 <= nums[i] <= 1000 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var rob = function(nums) {
    if(nums.length<2) return nums[0]
    let [skipfirst,skiplast] = [[],[]] //set to true if first row and column needs to set 0 as initially we will use it for keeping track instead of creating separate array(Space complexity)
    for (i=0; i<nums.length-1; i++){// buid 2 arrays skipping first and last to get Math.max of two
        skipfirst[i]=nums[i+1]
        skiplast[i] = nums[i]
    }
    const maxskipfirst= maxRob(skipfirst)// Use House robber
    const maxskiplast= maxRob(skiplast)
    return Math.max(maxskipfirst, maxskiplast)
};

var maxRob= (nums) =>{
    if(nums.length<2) return nums[0]

     let maxRob=[]
     maxRob[0]= nums[0];
     maxRob[1] = Math.max(nums[0],nums[1])
     for(i=2; i<nums.length; i++)
        maxRob[i] = Math.max(maxRob[i-2]+nums[i], maxRob[i-1])
        return maxRob[nums.length-1]
}