/* Given two strings s and t, return true if t is an anagram of s, and false otherwise.

An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.

 

Example 1:

Input: s = "anagram", t = "nagaram"
Output: true
Example 2:

Input: s = "rat", t = "car"
Output: false
 

Constraints:

1 <= s.length, t.length <= 5 * 104
s and t consist of lowercase English letters.
 

Follow up: What if the inputs contain Unicode characters? How would you adapt your solution to such a case? */


var isAnagram = (s, t, map = new Map()) => {
   if(s.length!==t.length)
        return false;
    for (i=0; i<s.length; i++){// for(const char of s)
        const count= (map.get(s[i]) || 0) +1;
        map.set(s[i],count);
        //console.log(map);
    }
    for (i=0; i<t.length; i++){
        if(!map.has(t[i]) || map.get(t[i]) === 0) return false; // if char is not present in map means not equal chars
        const count=map.get(t[i]) -1
        map.set(t[i],count);
        console.log('Map'+ i+ '::'+map);
    }
  /*   for (const [char,count] of map){
        if(count!==0) return false;
    } */

    return true;
}


s = "aab", t = "abb"
console.log('Results: '+isAnagram(s,t))