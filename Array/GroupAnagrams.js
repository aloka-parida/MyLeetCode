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

// var groupAnagrams = function(strs) {
//     let resMap=new Map();
//     for(const s of strs){
//         const keyArr=Array(26).fill(0); //First fill all 26 with 0  // To generate key
//         for (i=0; i<s.length; i++){
//             const asciiNo= s.charCodeAt(i) //Find the Ascii no
//             keyArr[asciiNo-97] +=1;  // Deduct with 97 or 'a'.charCodeAt(0) to start from 0,1,2,3..26
//         }
//         const key=keyArr.toString();
//         console.log(key)
//         if(resMap.has(key))
//             resMap.get(key).push(s)
//         else
//             resMap.set(key,[]);
//     }
//     return Object.values(resMap);//Will return only values not keys
// }
var groupAnagrams = function(strs) {

    // Map stores:
    // key   -> frequency pattern of characters
    // value -> array of words that match that pattern
    const map = new Map();

    // Process each word
    for (const word of strs) {

        // Create an array of 26 zeros
        // Each index represents a letter:
        //
        // 0 -> a
        // 1 -> b
        // 2 -> c
        // ...
        // 25 -> z
        const count = Array(26).fill(0);

        // Count occurrences of each character
        for (const ch of word) {

            // Convert character to ASCII code
            // Example:
            // 'a' -> 97
            // 'b' -> 98
            // 'z' -> 122
            const ascii = ch.charCodeAt(0);

            // Subtract 97 because ASCII value of 'a' is 97
            //
            // a -> 97 - 97 = 0
            // b -> 98 - 97 = 1
            // c -> 99 - 97 = 2
            //
            // This converts letters into array indexes 0-25
            count[ascii - 97]++;
        }

        // Convert frequency array to string
        // This becomes the unique key for anagrams
        //
        // Example for "eat":
        // "1,0,0,0,1,0,...,1,..."
        //
        // "eat", "tea", and "ate"
        // will all create the same key
        const key = count.join(",");

        // If key doesn't exist, create empty array
        if (!map.has(key)) {
            map.set(key, []);
        }

        // Add current word to its group
        map.get(key).push(word);
    }

    // Return only the grouped anagram arrays
    return [...map.values()];
};

strs = ["eat","tea","tan","ate","nat","bat"]

console.log('Results:  '+groupAnagrams(strs))