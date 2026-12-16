/* 
https://www.youtube.com/watch?v=LvygwImtvEw

https://www.youtube.com/watch?v=dzNIPX7HY6A
Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.

 

Example 1:

Input: intervals = [[1,3],[2,6],[8,10],[15,18]]
Output: [[1,6],[8,10],[15,18]]
Explanation: Since intervals [1,3] and [2,6] overlap, merge them into [1,6].
Example 2:

Input: intervals = [[1,4],[4,5]]
Output: [[1,5]]
Explanation: Intervals [1,4] and [4,5] are considered overlapping.
 

Constraints:

1 <= intervals.length <= 104
intervals[i].length == 2 */

/*
Sort intervals by their start time.
Keep the first interval in the result.
Compare each new interval with the last interval in the result.
If they overlap, merge them by updating the ending value.
If they don't overlap, add the interval as-is.
*/
/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
var merge = function(intervals) {

    // Sort intervals by starting value
    // Example:
    // [[8,10],[1,3],[2,6]]
    // becomes:
    // [[1,3],[2,6],[8,10]]
    intervals.sort((a, b) => a[0] - b[0]);

    // Start result with the first interval
    // shift() removes and returns the first element
    let result = [intervals.shift()];

    // Process remaining intervals one by one
    for (let interval of intervals) {

        // Get the last interval currently in result
        let lastInterval = result[result.length - 1];

        // Check for overlap
        //
        // Example:
        // lastInterval = [1,3]
        // interval     = [2,6]
        //
        // Since 3 >= 2, they overlap
        if (lastInterval[1] >= interval[0]) {

            // Merge the intervals
            // Start remains the same because array is sorted.
            // Only update the end value with the larger ending point.
            //
            // Example:
            // [1,3] and [2,6]
            // becomes [1,6]
            lastInterval[1] = Math.max(lastInterval[1], interval[1]);

        } else {

            // No overlap
            //
            // Example:
            // [1,6] and [8,10]
            //
            // Add current interval as a new interval
            result.push(interval);
        }
    }

    return result;
};