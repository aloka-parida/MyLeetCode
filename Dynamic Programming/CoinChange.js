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
    coinsDp[0]=0; // Create an array of amount+1 and calculate coins required for each anount e.g 1-12. 0 position will always have 0. Once we will fill up 1,2,3.. we can use these previous values to calculate current
    //suppose current example to make 1 we need 1 coin, to make 2 we need 1+1(2 coins which we can write 1 + (i-1) --> i-1 is for reminder
    for(i=1; i<=amount; i++){
        coinsDp[i] = amount+1; // Make all dp values to 12
        for(j=0; j<coins.length; j++){
            if(coins[j]<=i){
                //console.log('inside  '+ (1+ coinsDp[i-coins[j]]))
                //1+ coinsDp[i-coins[j]]  1 for the coin itself and coinsDp[i-coins[j]]  for getting the value for reminder from dp.
                coinsDp[i] = Math.min(coinsDp[i], 1+ coinsDp[i-coins[j]])
            }
        }
                //console.log('i '+ i +'  coinsDp[i] '+  coinsDp[i])
    }
    return coinsDp[amount]<= amount ? coinsDp[amount] : -1;
};

coins = [1,5,6,9]
console.log(coinChange(coins,11));