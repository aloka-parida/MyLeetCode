/* 
https://www.youtube.com/watch?v=uX0-xyPkR2w Concept
Implementation: https://www.youtube.com/watch?v=9M-cgCVt1d0

Given a string s, return the longest 
palindromic
 
substring
 in s.

 

Example 1:

Input: s = "babad"
Output: "bab"
Explanation: "aba" is also a valid answer.
Example 2:

Input: s = "cbbd"
Output: "bb"
 

Constraints:

1 <= s.length <= 1000
s consist of only digits and English letters. */

/**
 * @param {string} s
 * @return {string}
 */
var longestPalindrome = function(s) {
    if(s.length<2) return s
    let[startindex, maxindex] = [0,1]

    const longestpalidrome=(left,right)=>{

        while(s[left]===s[right] && left>=0 && right<s.length){
            if(right-left+1>maxindex){
                startindex=left;
                maxindex=right-left+1;
            }
            left--;
            right++;

        }

    }

    for(i=0; i<s.length; i++){
        longestpalidrome(i-1,i+1)
        longestpalidrome(i-1,i)
    }
    return s.slice(startindex,startindex+maxindex)
};