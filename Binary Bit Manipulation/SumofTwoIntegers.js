/* https://www.youtube.com/watch?v=gG3aJrbszFI

Given two integers a and b, return the sum of the two integers without using the operators + and -.

 

Example 1:

Input: a = 1, b = 2
Output: 3
Example 2:

Input: a = 2, b = 3
Output: 5
 

Constraints:

-1000 <= a, b <= 1000 

Operator	        Meaning	            Example
    ^	    XOR (add without carry)	1 ^ 1 = 0, 1 ^ 0 = 1
    &	    AND (find carry bits)	1 & 1 = 1
    <	    Left shift (move carry to next position)	001 << 1 = 010

XOR computes the sum of two numbers without considering carries, while AND followed by a left shift computes the carry bits. 
We repeatedly add the partial sum and carry until no carry remains, at which point the result is the final sum.

*/
/**
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
var getSum = function(a, b) {
    while (b !== 0) {
        const [ xor, carry ] = [ (a ^ b), ((a & b) << 1) ];

        a = xor;
        b = carry;
    }
    
    return a
};
console.log(getSum(1,2));