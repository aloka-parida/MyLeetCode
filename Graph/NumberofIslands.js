/* 
https://www.youtube.com/watch?v=q5ws1-ogjyU
Neetcode

Given an m x n 2D binary grid grid which represents a map of '1's (land) and '0's (water), return the number of islands.

An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are all surrounded by water.

 

Example 1:

Input: grid = [
  ["1","1","1","1","0"],
  ["1","1","0","1","0"],
  ["1","1","0","0","0"],
  ["0","0","0","0","0"]
]
Output: 1
Example 2:

Input: grid = [
  ["1","1","0","0","0"],
  ["1","1","0","0","0"],
  ["0","0","1","0","0"],
  ["0","0","0","1","1"]
]
Output: 3
 

Constraints:

m == grid.length
n == grid[i].length
1 <= m, n <= 300
grid[i][j] is '0' or '1'. */

/*
Every time we find an unvisited land cell (1), we have discovered a new island.
Run DFS from that cell and mark all connected land cells as visited.
Increase the island count by 1.
Continue scanning the grid.

Traverse the grid cell by cell. Whenever an unvisited land cell (1) is 
found, increment the island count and use DFS to mark all connected land 
cells as visited, ensuring the same island is counted only once.
2 2 0 0 0
2 2 0 0 0
0 0 2 0 0
0 0 0 2 2

 */
/**
 * @param {character[][]} grid
 * @return {number}
 */
var numIslands = function(grid) {
    // Get total rows and columns
    let [rows,columns,noOfIsland] = [grid.length, grid[0].length,0]
    let directions =[[1,0],[-1,0],[0,1],[0,-1]]  // Possible directions: right,left, up,down

    // DFS function to visit all connected land cells
    var dfs = (i,j) =>{
        grid[i][j]=2 //to mark visited
        let x,y
        for(dir of directions){
            // Calculate neighbor coordinates
            x= i + dir[0]
            y= j + dir[1]
            if(x>=0 && x<rows && y>=0 && y<columns && grid[x][y]==1) // check if valid, should not be visited and out of boundary
                dfs(x,y)
        }
    return;
    }


    
    for(let i=0; i<rows; i++){
        for(let j=0; j<columns; j++){
            if(grid[i][j] == 1){
                dfs(i,j)
            ++noOfIsland;
            }
        }
    }
    return noOfIsland;
};