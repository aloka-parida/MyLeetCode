/* Description
Given an array of meeting time intervals consisting of start and end times [[s1,e1],[s2,e2],...] (si < ei), determine if a person could attend all meetings. 
Example
Example1

Input: intervals = [(0,30),(5,10),(15,20)]
Output: false
Explanation: 
(0,30), (5,10) and (0,30),(15,20) will conflict
Example2

Input: intervals = [(5,8),(9,15)]
Output: true
Explanation: 
Two times will not conflict 

*/

var meetingRoomsAvailable = (intervals) =>{
    intervals.sort((a,b)=>a[0]-b[0]);
    let prev=intervals.shift();
    let len= intervals.length;

    for(i=0; i<len; i++){
        if(prev[1]>intervals[i][0])
            return false;
    }
return true;
}

let intervals = [[0,30],[30,40],[45,60]]
console.log(meetingRoomsAvailable(intervals))