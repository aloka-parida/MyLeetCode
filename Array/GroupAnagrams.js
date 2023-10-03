/* 
https://www.youtube.com/watch?v=-WlhTLacxbM
https://www.youtube.com/watch?v=C9V66KyZCP8
Given an array of strings strs, group the anagrams together. You can return the answer in any order.

An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.

 

Example 1:

Input: strs = ["eat","tea","tan","ate","nat","bat"]
Output: [["bat"],["nat","tan"],["ate","eat","tea"]]
Example 2:

Input: strs = [""]
Output: [[""]]
Example 3:

Input: strs = ["a"]
Output: [["a"]]
 

Constraints:

1 <= strs.length <= 104
0 <= strs[i].length <= 100
strs[i] consists of lowercase English letters. */

/**
 * @param {string[]} strs
 * @return {string[][]}
 */
/* var groupAnagrams = function(strs) {  //sorting with for loopp O(n*klogk space O(n*k))
    let resMap= new Map();
    for(const s of strs){
        const sortedString= s.split('').sort().join('');
        console.log(sortedString)
        if(resMap[sortedString])
            resMap[sortedString].push(s)
        else
            resMap[sortedString]=[s];
    }
    return Object.values(resMap);
}; */

var groupAnagrams = function(strs) {
    let resMap=new Map();
    for(const s of strs){
        const keyArr=Array(26).fill(0); //First fill all 26 with 0  // To generate key
        for (i=0; i<s.length; i++){
            const asciiNo= s.charCodeAt(i) //Find the Ascii no
            keyArr[asciiNo-97] +=1;  // Deduct with 97 or 'a'.charCodeAt(0) to start from 0,1,2,3..26
        }
        const key=keyArr.toString();
        console.log(key)
        if(resMap[key])
            resMap[key].push(s)
        else
            resMap[key]=[s];
    }
    return Object.values(resMap);//Will return only values not keys
}

strs = ["a"]

console.log(groupAnagrams(strs))