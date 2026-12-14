/*  Neetcode
https://www.youtube.com/watch?v=qkALRdedEhA
https://www.youtube.com/watch?v=ExY8svHF_Eo
You are given a string s and an integer k. You can choose any character of the string and change it to any other uppercase English character. You can perform this operation at most k times.

Return the length of the longest substring containing the same letter you can get after performing the above operations.

 

Example 1:

Input: s = "ABAB", k = 2
Output: 4
Explanation: Replace the two 'A's with two 'B's or vice versa.
Example 2:

Input: s = "AABABBA", k = 1
Output: 4
Explanation: Replace the one 'A' in the middle with 'B' and form "AABBBBA".
The substring "BBBB" has the longest repeating letters, which is 4.
There may exists other ways to achive this answer too.
 

Constraints:

1 <= s.length <= 105
s consists of only uppercase English letters.
0 <= k <= s.length */

var characterReplacement = (s, k) =>{
    let [left,max,map]=[0,0, new Map()];

    for (let right=0; right<s.length; right++){
        // Current window size
        let len= right-left+1;
        map.set(s[right], 1 + (map.get(s[right])||0));// put current character and count
        if((len - Math.max(...map.values()))>k){// if len- max character count>k we are done with left pointer, increase one to check next max
            map.set(s[left], map.get(s[right]) -1) // as left pointer moved 1 place we need to deduct the count of that char
            left++
        }
        len= right-left+1;
        max=Math.max(max,len);

    }

 return max;
};
s = "AABAABABBA";
console.log(characterReplacement(s,2));