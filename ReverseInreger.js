/* 
Given a signed 32-bit integer x, return x with its digits reversed. If reversing x causes the value to 
go outside the signed 32-bit integer range [-231, 231 - 1], then return 0.

Assume the environment does not allow you to store 64-bit integers (signed or unsigned).

 

Example 1:

Input: x = 123
Output: 321 */

const revInt= (orgInt) =>{
    if(orgInt<-123456 || orgInt>12345)
        return 0
let revInt=0
const isNeg = orgInt<0 ? true : false
console.log(isNeg);
orgInt= Math.abs(orgInt);
console.log(orgInt)
while(orgInt>0){
    let lastDigit=orgInt %10;
    revInt = revInt * 10 + lastDigit
    orgInt = parseInt(orgInt/10)
}
return isNeg ? -revInt : revInt;
}

console.log(revInt(101))