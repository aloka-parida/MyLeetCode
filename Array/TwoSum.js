/*  https://www.youtube.com/watch?v=_CoCO62fn_E&t=621s 
Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.

 

Example 1:
Input: nums = [2,7,11,15], target = 9   Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
Example 2:     Input: nums = [3,2,4], target = 6    Output: [1,2]
Example 3:     Input: nums = [3,3], target = 6   Output: [0,1]

Constraints:
2 <= nums.length <= 104
-109 <= nums[i] <= 109
-109 <= target <= 109
Only one valid answer exists. 

Input: nums = [3,3], target = 7
Input: nums = [], target = 6
Input: nums = [3,3,2,4], target = 6

*/


/* let twosum = (nums, target) =>{
    const compliment=new Map();
    const len=nums.length;
    
    for(let i=0;i<len;i++){
        if(compliment[nums[i]]>=0){//If it match in the map then index will be >=0
            console.log('Compliment loop  :  '+compliment[nums[i]])
            return [compliment[nums[i]],i]
        }

        compliment[target-nums[i]]=i;
        console.log('compliment:   ' + compliment)
    }
    
    return []
}

nums = [2,7,11,15]; target 9
Compliments[7,2,-2,-6]
[5,3,7,11] target 10
[5,7,3,-1]
console.log(twosum(nums,9)); */

let twosum = (nums, target) =>{
    const compliment=new Map();
    const len=nums.length;
for(let i=0;i<len;i++){
    if(compliment[nums[i]]>=0){//If it match in the map then index will be >=0
        console.log('Compliment loop  :  '+compliment[nums[i]])
        return [nums[compliment[nums[i]]],nums[i]]
    }
    compliment[target-nums[i]]=i;
    console.log('compliment:   ' + compliment)
}

return []
}
nums = [2,7,11,15];
console.log('Results: '+twosum(nums,9));
