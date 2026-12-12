/* 
https://www.youtube.com/watch?v=HehiIRa4geE
You are given an n x n 2D matrix representing an image, rotate the image by 90 degrees (clockwise).

You have to rotate the image in-place, which means you have to modify the input 2D matrix directly. DO NOT allocate another 2D matrix and do the rotation.

 

Example 1:


Input: matrix = [[1,2,3],[4,5,6],[7,8,9]]
Output: [[7,4,1],[8,5,2],[9,6,3]]
Example 2:


Input: matrix = [[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]
Output: [[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]]
 

Constraints:

n == matrix.length == matrix[i].length
1 <= n <= 20
-1000 <= matrix[i][j] <= 1000 */

/**
 * @param {number[][]} matrix
 * @return {void} Do not return anything, modify matrix in-place instead.
 */
var rotate = function(matrix) {
    let len = matrix.length;
    for(let row=0; row<len; row++){
       
        for(let col=row; col<matrix[0].length; col++){ //swap with same row and column numbers


        [matrix[row][col], matrix[col][row]]= [matrix[col][row], matrix[row][col]];
                //console.log(row)
                //console.log(col)
                //console.log(matrix)
                //console.log('----')

        }
    }
    for(let row of matrix){ 
        //console.log(row)
        row.reverse()
        }// reverse each row
};

/*
0
0
[ [ 1, 2, 3 ], [ 4, 5, 6 ], [ 7, 8, 9 ] ]
----
0
1
[ [ 1, 4, 3 ], [ 2, 5, 6 ], [ 7, 8, 9 ] ]
----
0
2
[ [ 1, 4, 7 ], [ 2, 5, 6 ], [ 3, 8, 9 ] ]
----
1
1
[ [ 1, 4, 7 ], [ 2, 5, 6 ], [ 3, 8, 9 ] ]
----
1
2
[ [ 1, 4, 7 ], [ 2, 5, 8 ], [ 3, 6, 9 ] ]
----
2
2
[ [ 1, 4, 7 ], [ 2, 5, 8 ], [ 3, 6, 9 ] ]
----
[ 1, 4, 7 ]
[ 2, 5, 8 ]
[ 3, 6, 9 ]

*/