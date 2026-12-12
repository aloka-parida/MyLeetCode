/* 
https://www.youtube.com/watch?v=LvbtUMdcgbw

Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence.

You must write an algorithm that runs in O(n) time.

 

Example 1:

Input: nums = [100,4,200,1,3,2]
Output: 4
Explanation: The longest consecutive elements sequence is [1, 2, 3, 4]. Therefore its length is 4.
Example 2:

Input: nums = [0,3,7,2,5,8,4,6,0,1]
Output: 9
 

Constraints:

0 <= nums.length <= 105
-109 <= nums[i] <= 109 */

var longestConsecutive = function(nums) {
    let map=new Map();
    let ans=0;
    for(i=0; i<nums.length; i++){
        map.set(nums[i],0); //visited//set the initial value to 0 once traverse in next step make it to 1 to mark as visited
    }
    
    for(let num of nums){
        let currentCount=1;
        let nextNum= num+1;
        while(map.has(nextNum) && map.get(nextNum)==0){
            currentCount++;
            map[nextNum]=1; //Once traversed make it one
            nextNum++;
        }

        let PrevNum= num-1;
        while(map.has(PrevNum) && map.get(PrevNum)==0){
            currentCount++;
            map[PrevNum]=1;
            PrevNum--;
        }

        ans= Math.max(ans, currentCount)
    }
    
    return ans;
};

nums = [0,3,7,2,5,8,4,6,0,1]
console.log(longestConsecutive(nums))