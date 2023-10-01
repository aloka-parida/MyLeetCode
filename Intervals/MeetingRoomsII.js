/* Description
Given an array of meeting time intervals consisting of start and end times [[s1,e1],[s2,e2],...] (si < ei), find the minimum number of conference rooms required.)


(0,8),(8,10) is not conflict at 8

Example
Example1

Input: intervals = [(0,30),(5,10),(15,20)]
Output: 2
Explanation:
We need two meeting rooms
room1: (0,30)
room2: (5,10),(15,20)
Example2

Input: intervals = [(2,7)]
Output: 1
Explanation: 
Only need one meeting room
 */

var meetingRoomsRequired = (intervals) =>{
    intervals.sort((a,b)=>a[0]-b[0]);
    if(intervals.length<=0) return 0;
    let prev=intervals.shift();
    let [len, count]= [intervals.length,1];

    for(i=0; i<len; i++){
        //console.log(prev[1])
        //console.log(intervals[i][0])
        if(prev[1]>intervals[i][0]){
            count++;
            prev=intervals[i];
        }
            
    }
return count;
}

let intervals = [[0,30],[5,10],[15,20]]
console.log(meetingRoomsRequired(intervals))