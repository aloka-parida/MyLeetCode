/* 
https://www.youtube.com/watch?v=dSxt3ZCbIqA
Given an m x n integer matrix matrix, if an element is 0, set its entire row and column to 0's.

You must do it in place.

 

Example 1:


Input: matrix = [[1,1,1],[1,0,1],[1,1,1]]
Output: [[1,0,1],[0,0,0],[1,0,1]]
Example 2:


Input: matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]
Output: [[0,0,0,0],[0,4,5,0],[0,3,1,0]]
 

Constraints:

m == matrix.length
n == matrix[0].length
1 <= m, n <= 200
-231 <= matrix[i][j] <= 231 - 1
 

Follow up:

A straightforward solution using O(mn) space is probably a bad idea.
A simple improvement uses O(m + n) space, but still not the best solution.
Could you devise a constant space solution? */

/**
 * @param {number[][]} matrix
 * @return {void} Do not return anything, modify matrix in-place instead.
 */
var setZeroes = function(matrix) {
    let [firstRow, firstCol] =[false,false];
//Traverse through the matrix and set the first row and column to 0 if any 0 found. To save extra space we are replacing with 0 if any 0 element on that row or column found.
    for(let i=0; i<matrix.length; i++){
        for(let j=0; j<matrix[0].length; j++){
            if(matrix[i][j]==0){
                if(i==0) firstRow = true;
                if(j==0) firstCol = true;
                matrix[0][j] = 0;
                matrix[i][0] = 0;
            }

        }
    }

//Traverse except the first row and col and make the rows and column to 0
    for(let i=1; i<matrix.length; i++){
        for(let j=1; j<matrix[0].length; j++){
            if(matrix[0][j] ==0 || matrix[i][0] ==0)
                matrix[i][j]=0;
        }

    }

    if(firstRow){// as first row have 0 value make all 0
        for(let j=0; j<matrix[0].length; j++){
            matrix[0][j]=0;
        }
    }
    if(firstCol){ // as first column have 0 value make all column value 0
        for(let i=0; i<matrix.length; i++){
            matrix[i][0]=0;
        }
    }
};