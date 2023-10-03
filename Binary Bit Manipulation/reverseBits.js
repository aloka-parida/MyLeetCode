/* https://www.youtube.com/watch?v=c3csDqb83OU

Reverse bits of a given 32 bits unsigned integer.

Note:

Note that in some languages, such as Java, there is no unsigned integer type. In this case, both input and output will be given as a signed integer type. They should not affect your implementation, as the integer's internal binary representation is the same, whether it is signed or unsigned.
In Java, the compiler represents the signed integers using 2's complement notation. Therefore, in Example 2 above, the input represents the signed integer -3 and the output represents the signed integer -1073741825.
 

Example 1:

Input: n = 00000010100101000001111010011100
Output:    964176192 (00111001011110000010100101000000)
Explanation: The input binary string 00000010100101000001111010011100 represents the unsigned integer 43261596, so return 964176192 which its binary representation is 00111001011110000010100101000000.
Example 2:

Input: n = 11111111111111111111111111111101
Output:   3221225471 (10111111111111111111111111111111)
Explanation: The input binary string 11111111111111111111111111111101 represents the unsigned integer 4294967293, so return 3221225471 which its binary representation is 10111111111111111111111111111111.
 

Constraints:

The input must be a binary string of length 32
 

Follow up: If this function is called many times, how would you optimize it? */

/**
 * @param {number} n - a positive integer
 * @return {number} - a positive integer
 */
var reverseBits = function(n, revbit = 0) {
    bit=0; //32 0s
    let revbit=0;
    for (i=0; i<32; i++){
     bit= (n>>i) & 1  // remove i no of digits from right & 1 will make all other 0 except last. ??for 101 bit will be  000000000..0001 as all other will be 0
      revbit = revbit | (bit << (31-i)) // this will place 1 into 31st position with or condition. First time revBit will be all 0
        
    }
    return revbit>>>0;//https://www.geeksforgeeks.org/what-is-javascript-operator-and-how-to-use-it/ returns a 32-bit non-negative integer. 
};

n = 1256;
console.log(reverseBits(n));