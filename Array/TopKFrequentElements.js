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
// var topKFrequent = function(nums, k) {
//     const mp = new Map();
//     const arr = new Array(nums.length + 1).fill(0);
//     const ans = [];

//     nums.forEach(el => {
//         const val = mp.get(el) || 0;
//         mp.set(el, val + 1);
//     });
//     //console.log(mp);
//     for ( let [key, value] of mp ) {// Putting all element for the same frequency(val) in bucket
//         const prev = arr[value] || [];
//         //console.log(prev)
//         prev.push(key);
//         //console.log('push ' + prev)
//         arr[value] = prev;
//     }
//    //console.log('Outside : '+arr);
//     arr.reverse();
//     for (let el of arr) {
//         if (k < 1) break;
//         //console.log('el '+el)
//         if (el) {
//             //console.log('Inside el '+el)
//             for (let el2 of el) {
//                 //console.log('Inside  for el2 '+el2)
//                 ans.push(el2);
//                 k--;
//             }
//         }
//     }

//     return ans;
// };

// nums = [1,1,1,2,2,3,3], k = 2
// console.log(topKFrequent(nums,2))

/**
 * Return the k most frequent elements in the array.
 *
 * Time Complexity: O(n log n)
 * Space Complexity: O(n)
 *
 * @param {number[]} nums - Input array
 * @param {number} k - Number of most frequent elements to return
 * @return {number[]}
 */
function topKFrequent(nums, k) {
    // Step 1: Count frequency of each number
    const frequencyMap = new Map();

    for (const num of nums) {
        frequencyMap.set(num, (frequencyMap.get(num) || 0) + 1);
    }

    // Example:
    // nums = [1,1,1,2,2,3]
    // frequencyMap = {
    //   1 => 3,
    //   2 => 2,
    //   3 => 1
    // }

    // Step 2: Convert map entries into an array
    const entries = Array.from(frequencyMap.entries());

    // entries = [
    //   [1, 3],
    //   [2, 2],
    //   [3, 1]
    // ]

    // Step 3: Sort by frequency in descending order
    entries.sort((a, b) => b[1] - a[1]);
    //entries.reverse();

    // After sorting:
    // [
    //   [1, 3],
    //   [2, 2],
    //   [3, 1]
    // ]

    // Step 4: Take first k elements and return only the numbers
    return entries
        .slice(0, k)
        .map(entry => entry[0]);
}

// Example Usage
console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2));
// Output: [1, 2]