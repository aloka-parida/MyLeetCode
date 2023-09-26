/* 
Needcode video..
Given an integer n, return an array ans of length n + 1 such that for each i (0 <= i <= n), ans[i] is the number of 1's in the binary representation of i.
Example 1:

Input: n = 2
Output: [0,1,1]
Explanation:
0 --> 0
1 --> 1
2 --> 10
Example 2:

Input: n = 5
Output: [0,1,1,2,1,2]
Explanation:
0 --> 0
1 --> 1
2 --> 10
3 --> 11
4 --> 100
5 --> 101
 

Constraints:

0 <= n <= 105 */

/**
 * @param {number} n
 * @return {number[]}
 */
var countBits = function(n) {
    /* arrResult=[];
    offSet=0;
    for(i=0; i<=n ; i++){

        if(offSet * 2 == i )
            offSet = i;

        arrResult.push(1+)
    }
 */

     let arrResult=[];
 
    for(i=0; i<=n ; i++){
        console.log(i.toString(2))
        console.log(i.toString(2).split('1'))
        arrResult.push(i.toString(2).split('1').length-1)
    }
    return arrResult;
};

n = 20
console.log(countBits(n));