/* https://www.youtube.com/watch?v=EBNPu0GgM64
Neetcode

Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order.

Example 1:

Input: nums = [1,1,1,2,2,3], k = 2
Output: [1,2]
Example 2:

Input: nums = [1], k = 1
Output: [1]
 

Constraints:

1 <= nums.length <= 105
-104 <= nums[i] <= 104
k is in the range [1, the number of unique elements in the array].
It is guaranteed that the answer is unique.
 

Follow up: Your algorithm's time complexity must be better than O(n log n), where n is the array's size. */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var topKFrequent = function(nums, k) {
    const mp = new Map();
    const arr = new Array(nums.length + 1).fill(0);
    const ans = [];

    nums.forEach(el => {
        const val = mp.get(el) || 0;
        mp.set(el, val + 1);
    });
    //console.log(mp);
    for ( let [key, value] of mp ) {
        const prev = arr[value] || [];
        //console.log(prev)
        prev.push(key);
        //console.log('push ' + prev)
        arr[value] = prev;
    }
   //console.log('Outside : '+arr);
    arr.reverse();
    for (let el of arr) {
        if (k < 1) break;
        //console.log('el '+el)
        if (el) {
            //console.log('Inside el '+el)
            for (let el2 of el) {
                //console.log('Inside  for el2 '+el2)
                ans.push(el2);
                k--;
            }
        }
    }

    return ans;
};

nums = [1,1,1,2,2,3,3], k = 2
console.log(topKFrequent(nums,2))