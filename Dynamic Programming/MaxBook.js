/* https://www.youtube.com/watch?v=NNcN5X1wsaw
https://www.youtube.com/watch?v=hxaTNNQmx4c
You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money.

Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1.

You may assume that you have an infinite number of each kind of coin.

 

Example 1:

Input: coins = [1,2,5], amount = 11
Output: 3
Explanation: 11 = 5 + 5 + 1
Example 2:

Input: coins = [2], amount = 3
Output: -1
Example 3:

Input: coins = [1], amount = 0
Output: 0
 

Constraints:

1 <= coins.length <= 12
1 <= coins[i] <= 231 - 1
0 <= amount <= 104 */

/**
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
var coinChange = function(coins, amount) {
    if(amount<=0) return 0
    let coinsDp=[];
    coinsDp[0]=0;
    for(i=1; i<=amount; i++){
        coinsDp[i] = amount+1;
        for(j=0; j<coins.length; j++){
            if(coins[j]<=i){
                //console.log('inside  '+ (1+ coinsDp[i-coins[j]]))
                coinsDp[i] = Math.min(coinsDp[i], 1+ coinsDp[i-coins[j]])
            }
        }
                console.log('i '+ i +'  coinsDp[i] '+  coinsDp[i])
    }
    return coinsDp[amount]<= amount ? coinsDp[amount] : -1;
};

coins = [1,2,3,4,6,8]
console.log(coinChange(coins,5));