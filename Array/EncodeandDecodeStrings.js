/* Description
Design an algorithm to encode a list of strings to a string. The encoded string is then sent over the network and is decoded back to the original list of strings.

Please implement encode and decode

Example
Example1

Input: ["lint","code","love","you"]
Output: ["lint","code","love","you"]
Explanation:
One possible encode method is: "lint:;code:;love:;you"
Example2

Input: ["we", "say", ":", "yes"]
Output: ["we", "say", ":", "yes"]
Explanation:
One possible encode method is: "we:;say:;:::;yes" */


/**  Method 1
 * Non-ASCII Delimiter - Ignore Auxiliary Space
 * Time O(N) | Space O(1)
 */

/* var encode = (strs, nonASCIICode = String.fromCharCode(257)) => {
    console.log(nonASCIICode);
    return strs.join('~#');/ /Time O(N) | Ignore Auxillary Space O(N) 
};


var decode = (strs, nonASCIICode = String.fromCharCode(257)) => {
    return strs.split('~#');// Time O(N) | Ignore Auxillary Space O(N)
}; */

//  Method 2
var encode= (strs) =>{
        // write your code here
        let encStr='';
        for (const str of strs){
            // Example:
            // "lint" -> "4#lint" the length 4 will help to substring.
            encStr += str.length + '#' + str;
        }
        return encStr;
    } 

    /*
     * @param str: A string
     * @return: decodes a single string to a list of strings
     */
//    var decode= (str) =>{
//         // write your code here
//         let ans =[];
//         //console.log('l'.charCodeAt(0))
//         for(let i=0; i<str.length; i++){
//             //console.log(str.charCodeAt(i));
//             //console.log('out  '+i);
//             //check if number and # combination is there
//             if((str.charCodeAt(i)>='0'.charCodeAt(0) && (str.charCodeAt(i)<='9'.charCodeAt(0))) && str[i+1]=='#'){
//                 //console.log(i);
//                 ans.push(str.slice(i+2,i+2+parseInt(str[i])));// start index +2 to avoid the number#
//                 i+= parseInt(str[i])+1; //set i to next number+#
//             }
            
//         }
//         return ans;
//     } 
/**
 * Decodes the encoded string back into an array of strings.
 *
 * @param {string} s
 * @return {string[]}
 */
function decode(s) {

    const result = [];

    let i = 0;

    // Continue until the entire encoded string is processed
    while (i < s.length) {

        // Find the '#' separator
        let j = i;

        while (s[j] !== "#") {
            j++;
        }

        // Extract length before '#'
        //
        // Example:
        // "4#lint"
        // length = 4
        const length = parseInt(s.substring(i, j));

        // Move to first character of actual string
        const start = j + 1;

        // Extract exactly 'length' characters
        const word = s.substring(start, start + length);

        result.push(word);

        // Move pointer to next encoded word
        i = start + length;
    }

    return result;
}

    strs = ["lint","code","love","you"];
    console.log('Encode'+encode(strs));

    str ='4#lint4#code4#love3#you'
    console.log('Decode'+decode(str));