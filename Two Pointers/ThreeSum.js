/* https://www.youtube.com/watch?v=cRBSOz49fQk
Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.

Notice that the solution set must not contain duplicate triplets.

Example 1:

Input: nums = [-1,0,1,2,-1,-4]
Output: [[-1,-1,2],[-1,0,1]]
Explanation: 
nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0.
nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0.
nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0.
The distinct triplets are [-1,0,1] and [-1,-1,2].
Notice that the order of the output and the order of the triplets does not matter.

Example 2:
Input: nums = [0,1,1]
Output: []
Explanation: The only possible triplet does not sum up to 0.

Example 3:
Input: nums = [0,0,0]
Output: [[0,0,0]]
Explanation: The only possible triplet sums up to 0.
 
Constraints:
3 <= nums.length <= 3000
-105 <= nums[i] <= 105 */
/**
 * [-4, -1, -1, 0, 1, 2]
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function(nums) {
    const len = nums.length;
    //const arrResult = new Set();
    const arrResult = [];
    if(len<3)
        return arrResult;

    nums.sort((a,b)=>a-b);

    console.log(nums);
    for(i=0; i<len-2; i++){// as it's triplet we need min 2 elements to sum that's why len-2
        if (nums[i]>0) break; //As it's sorted no more 0 possible
        if (i > 0 && nums[i] === nums[i - 1]) continue; //if current number= previous number go to next as we don't want to keep duplicates
        let [left,right] = [i+1 , len-1] // we will start adding i from for loop and i+1 in while
        while(left < right){
            let sum=nums[i] + nums[left] + nums[right];
            if( sum==0 ){
                arrResult.push([nums[i] , nums[left] , nums[right]])
                left++;
                right--;
                // Skip duplicate left values
                while (
                    left < right &&
                    nums[left] === nums[left - 1]
                ) {
                    left++;
                }

                // Skip duplicate right values
                while (
                    left < right &&
                    nums[right] === nums[right + 1]
                ) {
                    right--;
                }
            }else if(sum>0)// We need to find a smaller number so we will do right-- to take next small number
                right--
            else// sum<0 means we need bigger no to add to make it zero. increase the left++ to go to next big number
                left++

        }
    }
    return arrResult;
};
/**
 * @param {number[]} nums
 * @return {number[][]}
 */
/* var threeSum = function(nums) {
    const res = [];
    nums.sort((a,b) => a-b)

    for (let i = 0; i < nums.length; i++) {
        const a = nums[i];
        if (a > 0) break;
        if (i > 0 && a === nums[i - 1]) continue;

        let l = i + 1;
        let r = nums.length - 1;
        while (l < r) {
            const threeSum = a + nums[l] + nums[r];
            if (threeSum > 0) {
                r--;
            } else if (threeSum < 0) {
                l++;
            } else {
                res.push([a, nums[l], nums[r]]);
                l++;
                r--;
                while (nums[l] === nums[l - 1] && l < r) {
                    l++;
                }
            }
        }
    }
    return res;
}
 */

nums = [-1,0,1,2,-1,-4];
console.log(threeSum(nums));