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
 
The formula is 1+dp[n-offset]
offset = 1,2,4,8,16 ... offset is power of 2.

Constraints:

0 <= n <= 105 */

/**
 * @param {number} n
 * @return {number[]}
 */
var countBits = function(n) {
    let arrResult=[]//new Array(n+1).fill(0);
    arrResult[0] = 0 // First bit always 0 
    offSet=1;
    for(i=1; i<=n ; i++){

        if(offSet * 2 == i )
            offSet = i;

        arrResult[i]=1 + arrResult[i-offSet] // 1+(n-offset) (2 power n,  0,2,4,8,16)
    }
    return arrResult;
 /*

     let arrResult=[];
 
    for(i=0; i<=n ; i++){
        //console.log(i.toString(2))
        //console.log(i.toString(2).split('1'))
        arrResult.push(i.toString(2).split('1').length-1)
    }
    return arrResult;
    */
};


n = 2
console.log(countBits(n));

/*
0
[ '0' ]
1
[ '', '' ]
10
[ '', '0' ]
*/