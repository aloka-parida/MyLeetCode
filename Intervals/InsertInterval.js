/* 
Neetcode concept 

You are given an array of non-overlapping intervals intervals where intervals[i] = [starti, endi] represent the start and the end of the ith interval and intervals is sorted in ascending order by starti. You are also given an interval newInterval = [start, end] that represents the start and end of another interval.

Insert newInterval into intervals such that intervals is still sorted in ascending order by starti and intervals still does not have any overlapping intervals (merge overlapping intervals if necessary).

Return intervals after the insertion.

 

Example 1:

Input: intervals = [[1,3],[6,9]], newInterval = [2,5]
Output: [[1,5],[6,9]]
Example 2:

Input: intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]
Output: [[1,2],[3,10],[12,16]]
Explanation: Because the new interval [4,8] overlaps with [3,5],[6,7],[8,10].
 

Constraints:

0 <= intervals.length <= 104
intervals[i].length == 2
0 <= starti <= endi <= 105
intervals is sorted by starti in ascending order.
newInterval.length == 2
0 <= start <= end <= 105 */


/**
 * @param {number[][]} intervals
 * @param {number[]} newInterval
 * @return {number[][]}
 */
var insert = function(intervals, newInterval) {
    let [res, len]=[[], intervals.length];

    for(i=0; i<len; i++){
        
        //if new interval greater than current interval then insert interval
        // CASE 1:
        // New interval starts AFTER current interval ends.
        // No overlap.
        //
        // Example:
        // current = [1,3]
        // new     = [5,7]
        //
        // Keep current interval and continue searching.
        if (newInterval[0]> intervals[i][1])
            res.push(intervals[i])
        // CASE 2:
        // New interval ends BEFORE current interval starts.
        // No overlap and we've found the insertion point.
        //
        // Example:
        // new     = [2,4]
        // current = [6,8]
        //
        // Since intervals are sorted,
        // all remaining intervals will come after current.
        //if new interval is less than intervals
        else if(newInterval[1]< intervals[i][0]){
            // Insert merged new interval
            // Add all remaining intervals
             res.push(newInterval,...intervals.slice(i))
             return res;
        }
        //if new interval overlaps
        // CASE 3:
        // Intervals overlap.
        //
        // Example:
        // current = [1,3]
        // new     = [2,5]
        //
        // Merge them by expanding newInterval.
        else{
            // Take smaller start
            newInterval[0]= Math.min(newInterval[0],intervals[i][0])
            // Take larger end
            newInterval[1]= Math.max(newInterval[1],intervals[i][1])
        }
    }
    // If we reach here,
    // either newInterval belongs at the end
    // or it absorbed several overlapping intervals.
    res.push(newInterval);
    return res;
};
