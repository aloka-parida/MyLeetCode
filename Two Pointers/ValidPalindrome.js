/*  Neetcode 
A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all 
non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters 
and numbers.

Given a string s, return true if it is a palindrome, or false otherwise.

 

Example 1:

Input: s = "A man, a plan, a canal: Panama"
Output: true
Explanation: "amanaplanacanalpanama" is a palindrome.
Example 2:

Input: s = "race a car"
Output: false
Explanation: "raceacar" is not a palindrome.
Example 3:

Input: s = " "
Output: true
Explanation: s is an empty string "" after removing non-alphanumeric characters.
Since an empty string reads the same forward and backward, it is a palindrome.
 

Constraints:

1 <= s.length <= 2 * 105
s consists only of printable ASCII characters. */



var palidrome=(str)=>{
/*     Note that the gi is necessary because it means global (not just on the first match), 
    and case-insensitive, which is why I have a-z instead of a-zA-Z. 
    And the ^ inside the brackets means "anything not in these brackets". */
   //************** */ let str=s.toLowerCase().replace(/[^a-z0-9]/g,""); //O(N) space complexisity
    // console.log(str)
    const isAlphaNumeric=(chr)=>{
        return (chr>='a' && chr<='z' || chr>='0' && chr<='9');
    };
    //str=str.toLowerCase().replace(/[^a-z0-9]/g,""); //O(N) space complexisity
    let [leftindex,rightIndex]=[0, str.length-1]
    console.log(str)
    str= str.toLowerCase();
    while (leftindex<rightIndex){
        //This is without regexs
        if(!(isAlphaNumeric(str[leftindex]))){
            leftindex++; continue;
        }
        if(!(isAlphaNumeric(str[rightIndex]))){
            rightIndex--; continue;
        }


        //console.log('str[leftindex]' + str[leftindex])
        //console.log('str[rightIndex]' + str[rightIndex])
        if(str[leftindex]!==str[rightIndex]){
            return false;
        }
        leftindex++
        rightIndex--
    }
return true;
/*     let arr=[...s];
    // console.log(arr);
    let reversearr=[...arr]
    reversearr.reverse();
    // console.log(reversearr)
    let isPalidrome= (arr.length == reversearr.length) && arr.every(function(element, index) {
        console.log(element === reversearr[index])
        return element === reversearr[index]; 
    });
    console.log(isPalidrome) */
}

console.log( palidrome('A man, &**a 0plan, a canal: Panama'))