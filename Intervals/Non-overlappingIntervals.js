/* 
Neet code
Given an array of intervals intervals where intervals[i] = [starti, endi], return the minimum number of intervals you need to remove to make the rest of the intervals non-overlapping.

 

Example 1:

Input: intervals = [[1,2],[2,3],[3,4],[1,3]]
Output: 1
Explanation: [1,3] can be removed and the rest of the intervals are non-overlapping.
Example 2:

Input: intervals = [[1,2],[1,2],[1,2]]
Output: 2
Explanation: You need to remove two [1,2] to make the rest of the intervals non-overlapping.
Example 3:

Input: intervals = [[1,2],[2,3]]
Output: 0
Explanation: You don't need to remove any of the intervals since they're already non-overlapping.
 

Constraints:

1 <= intervals.length <= 105
intervals[i].length == 2
-5 * 104 <= starti < endi <= 5 * 104 

We need to remove the minimum number of intervals so that the remaining intervals do not overlap.

When two intervals overlap:

Remove one of them.
Keep the interval that ends earlier (smaller end value).
Keeping the smaller end gives more room for future intervals and minimizes future overlaps.


*/


/**
 * @param {number[][]} intervals
 * @return {number}
 */
var eraseOverlapIntervals = function(intervals) {

    // Sort intervals by start time
    intervals.sort((a, b) => a[0] - b[0]);

    // Take the first interval as the current interval to compare against
    let prev = intervals.shift();

    // len = number of remaining intervals
    // count = number of intervals removed
    let [len, count] = [intervals.length, 0];

    // Iterate through remaining intervals
    for (let i = 0; i < len; i++) {

        // Case 1:
        // No overlap
        // Example:
        // prev = [1,2]
        // current = [3,4]
        if (prev[1] <= intervals[i][0]) {

            // Move prev forward
            prev = intervals[i];

        } else {

            // Case 2:
            // Overlap exists
            // Example:
            // prev = [1,4]
            // current = [2,5]
            count++;

            // Keep the interval with the smaller ending time.
            // This gives maximum space for future intervals.
            //
            // Example:
            // [1,4] and [2,3]
            // Keep [2,3] because it ends earlier.
            prev[1] = Math.min(prev[1], intervals[i][1]);
        }
    }

    // Return minimum intervals removed
    return count;
};
