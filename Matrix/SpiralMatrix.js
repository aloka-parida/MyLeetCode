/* 
https://www.youtube.com/watch?v=aqVW8IuXUF0
Given an m x n matrix, return all elements of the matrix in spiral order.

 

Example 1:


Input: matrix = [[1,2,3],[4,5,6],[7,8,9]]
Output: [1,2,3,6,9,8,7,4,5]
Example 2:


Input: matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]]
Output: [1,2,3,4,8,12,11,10,9,5,6,7]
 

Constraints:

m == matrix.length
n == matrix[i].length
1 <= m, n <= 10
-100 <= matrix[i][j] <= 100 */

/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
var spiralOrder = function(matrix) {
    let[rowstart, rowend,colstart,colend] =[0,matrix.length-1,0,matrix[0].length-1];
    let res=[];
    while(rowstart<=rowend && colstart<=colend){
        //Traverse right
        for(let j=colstart; j<=colend; j++){
            res.push(matrix[rowstart][j]);
        }
        rowstart++;
        //Traverse down
        for(let i=rowstart; i<=rowend; i++){
            res.push(matrix[i][colend])
        }
        colend--;
        //Traverse left
        if(rowstart<=rowend){ //to make sure it's not going out of bound
            for(let k=colend; k>=colstart; k--){
                res.push(matrix[rowend][k])
            }
        }
        rowend--;
        //Traverse up
        if(colstart<=colend){ //to make sure it's not going out of bound
            for(let l=rowend; l>=rowstart; l--){
                res.push(matrix[l][colstart])
            }
        }
        colstart++
    }
    return res;
};