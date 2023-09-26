/* Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.

Example 1:

Input: nums = [1,2,3,1]
Output: true
Example 2:

Input: nums = [1,2,3,4]
Output: false
Example 3:

Input: nums = [1,1,1,3,3,4,3,2,4,2]
Output: true 
*/

/*var containsDuplicate = function(nums) {
    let arrLen=nums.length;
    let arrMap= new Map();
    for(let i=0;i<arrLen;i++){
            if(arrMap[nums[i]]==undefined)// array map will be undefined if no match, then add this no to map for future check
                arrMap[nums[i]]=i;
            else return true
    }
    return false;
};*/

/**
 * Brute Force - Linear Search
 * Time O(N^2) | Space O(1)
 * https://leetcode.com/problems/contains-duplicate/
 * @param {number[]} nums
 * @return {boolean}
 */
/* var containsDuplicate = (nums) => {
    for (let right = 0; right < nums.length; right++) {//Time O(N)
        for (let left = 0; left < right; left++) {         //Time O(N)
            const isDuplicate = nums[left] === nums[right];
            if (isDuplicate) return true;
        }
    }

    return false;
}
 */
/**
 * Sort - HeapSort Space O(1) | QuickSort Space O(log(N))
 * Time O(N * log(N)) | Space O(1)
 * https://leetcode.com/problems/contains-duplicate/
 * @param {number[]} nums
 * @return {boolean}
 */
/* var containsDuplicate = (nums) => {
    nums.sort((a, b) => a - b);//Time O(N * log(N)) | Space O(1 || log(N))

    return hasDuplicate(nums);
}

const hasDuplicate = (nums) => {
    for (let curr = 0; curr < (nums.length - 1); curr++) {//Time O(N)
        const next = (curr + 1);

        const isNextDuplicate = nums[curr] === nums[next];
        if (isNextDuplicate) return true;
    }

    return false;
}
 */
/**
 * Hash Set
 * Time O(N) | Space O(N)
 * https://leetcode.com/problems/contains-duplicate/
 * @param {number[]} nums
 * @return {boolean}
 */
/* var containsDuplicate = (nums) => {
    const numsSet = new Set(nums);   // Time O(N) | Space O(N) 
    const isEqual = numsSet.size === nums.length;

    return !isEqual;
}; */

/**
 * Hash Set - Early Exit
 * Time O(N) | Space O(N)
 * https://leetcode.com/problems/contains-duplicate/
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = (nums, numsSet = new Set()) => {
    for (const num of nums) {//Time O(N)
        if (numsSet.has(num)) return true;

        numsSet.add(num);       //Space O(N)
    }

    return false;
}; 


nums = [1,1,1,3,3,4,3,2,4,2]
console.log(containsDuplicate(nums))