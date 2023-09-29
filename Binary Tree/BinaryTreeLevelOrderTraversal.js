/* https://www.youtube.com/watch?v=6ZnyEApgFYg
Given the root of a binary tree, return the level order traversal of its nodes' values. (i.e., from left to right, level by level).

Example 1:

Input: root = [3,9,20,null,null,15,7]
Output: [[3],[9,20],[15,7]]
Example 2:

Input: root = [1]
Output: [[1]]
Example 3:

Input: root = []
Output: []
 

Constraints:

The number of nodes in the tree is in the range [0, 2000].
-1000 <= Node.val <= 1000 */

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number[][]}
 */
var levelOrder = function(root) {
    if (root===null) return []
    let actRes=[]
    let queue = [root]
    while(queue.length){
        let res=[]
        console.log('while')
        for (let i = (queue.length - 1); 0 <= i; i--) {
            const node = queue.shift(); // Time O(N) ... This can be O(1) if we use an actual queue data structure
            console.log(i)
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);

            res.push(node.val);
            console.log(res)
        }
        actRes.push(res)
    }
    return actRes;
};

/*
while
0
[ 3 ]
while
1
[ 9 ]
0
[ 9, 20 ]
while
1
[ 15 ]
0
[ 15, 7 ]
*/