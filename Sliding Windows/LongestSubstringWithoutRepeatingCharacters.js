/*  Neetcode 
https://www.youtube.com/watch?v=U2ppEzBaMck
Given a string s, find the length of the longest 
substring without repeating characters.

Example 1:

Input: s = "abcabcbb"
Output: 3
Explanation: The answer is "abc", with the length of 3.
Example 2:

Input: s = "bbbbb"
Output: 1
Explanation: The answer is "b", with the length of 1.
Example 3:

Input: s = "pwwkew"
Output: 3
Explanation: The answer is "wke", with the length of 3.
Notice that the answer must be a substring, "pwke" is a subsequence and not a substring.
 

Constraints:

0 <= s.length <= 5 * 104
s consists of English letters, digits, symbols and spaces. */

/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    let [left,right,max] =[0,0,0]
    let charSet = new Set(); // only to check repeating character to avoid loop.
    while(right <s.length){
        // If current character already exists,
        // shrink the window from the left
        if(charSet.has(s[right])){
            charSet.delete(s[left])
            left++;
        }
        // Add current character to the set
        charSet.add(s[right])
        //console.log(charSet);
        max=Math.max(max, charSet.size);
        right++
    }
    return max;
};
const s= "bbbb"
console.log(lengthOfLongestSubstring(s))