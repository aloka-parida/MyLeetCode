/* 
Concept:  https://www.youtube.com/watch?v=iWenZCZEBIA
Implementation: https://www.youtube.com/watch?v=cQsbVsLHAUo

Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words.

Note that the same word in the dictionary may be reused multiple times in the segmentation.

 

Example 1:

Input: s = "leetcode", wordDict = ["leet","code"]
Output: true
Explanation: Return true because "leetcode" can be segmented as "leet code".
Example 2:

Input: s = "applepenapple", wordDict = ["apple","pen"]
Output: true
Explanation: Return true because "applepenapple" can be segmented as "apple pen apple".
Note that you are allowed to reuse a dictionary word.
Example 3:

Input: s = "catsandog", wordDict = ["cats","dog","sand","and","cat"]
Output: false
 

Constraints:

1 <= s.length <= 300
1 <= wordDict.length <= 1000
1 <= wordDict[i].length <= 20
s and wordDict[i] consist of only lowercase English letters.
All the strings of wordDict are unique. */

/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {boolean}
 */
var wordBreak = function(s, wordDict) {
    let dp = new Array(s.length+1).fill(false)  //Better performance concept video
        dp[0]= true;
        for(i=0;i<=s.length; i++){
            //if(dp[i]==false) continue
            for(j=0; j<i; j++){
                if(dp[j] && wordDict.includes(s.slice(j,i))) // if dp[i] will be true then dp[j] will be true as it's behind
                    dp[i] = true;
            }
        }
        return dp[s.length];

        
       /*  let dp = new Array(s.length+1).fill(false)
        dp[0]= true;
        for(i=0;i<=s.length; i++){
            if(dp[i]==false) continue
            for(j=i+1; j<=s.length; j++){
                if(wordDict.includes(s.slice(i,j)))
                    dp[j] = true;
            }
        }
        return dp[s.length]; */

};