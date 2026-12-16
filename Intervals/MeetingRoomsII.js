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

Input: intervals = [(0,30),(5,10),(10,15)]

[0,5,10]
[10,15,30]


Store all start times separately.
Store all end times separately.
Sort both arrays.
Use two pointers:
i → current meeting start
endpos → earliest meeting ending

 */

var meetingRoomsRequired = (intervals) =>{
   
if(!intervals || intervals.length<=0) return 0;
const start=intervals.map((interval)=> interval[0]).sort((a,b)=>(a-b))
const end=intervals.map((interval)=> interval[1]).sort((a,b)=>(a-b))

let [endpos, count]=[0,0]
//console.log(start)
//console.log(end) 
for(i=0; i<intervals.length; i++){
    //console.log(start[i])
    //console.log(end[endpos])    
   // console.log('----')
    if(start[i] < end[endpos]){
        count++;
    }
    else{
        endpos++
    }
    console.log(count)
}
return count;


/* let [e,s, count,res]=[0,0,0,0]
while(s<intervals.length){
    console.log(start[s])
    console.log(end[e])    
    console.log('----')
    if(start[s] < end[e]){
        count++; 
    }
    else{
        e++
        count--
    }
   console.log(count)     
    s++;
    res=Math.max(res, count)
}
return res; */
}


let intervals = [[0,30],[5,10],[10,15],[30,40],[35,45] ]
console.log(meetingRoomsRequired(intervals))