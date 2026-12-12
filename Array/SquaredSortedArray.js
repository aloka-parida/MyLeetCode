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

/**
 * Given a sorted array of integers (can contain negative numbers),
 * return a new array containing the squares of each number,
 * also sorted in ascending order.
 *
 * Example:
 * Input : [-7, -3, 1, 4, 8]
 * Output: [1, 9, 16, 49, 64]
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
function sortedSquaredArray(array) {

    // Pointer at the beginning of the array
    let left = 0;

    // Pointer at the end of the array
    let right = array.length - 1;

    // Position where next largest squared value should be inserted
    let resIdx = array.length - 1;

    // Initialize result array with same size
    const arrResult = new Array(array.length).fill(0);

    // Continue until both pointers cross each other
    while (left <= right) {

        // Square of left value
        const leftsqVal = Math.pow(array[left], 2);

        // Square of right value
        const rightsqVal = Math.pow(array[right], 2);

        /*
         * Compare squared values from both ends.
         * Since the array is already sorted,
         * the largest square must come from either:
         *   - the most negative number (left side)
         *   - the largest positive number (right side)
         */
        if (leftsqVal < rightsqVal) {

            // Place the larger square at the current result index
            arrResult[resIdx] = rightsqVal;

            // Move right pointer inward
            right--;
        } else {

            // Left square is larger (or equal)
            arrResult[resIdx] = leftsqVal;

            // Move left pointer inward
            left++;
        }

        // Move to next position from the end
        resIdx--;
    }

    return arrResult;
}
  