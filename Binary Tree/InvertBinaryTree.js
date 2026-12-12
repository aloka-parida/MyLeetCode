/* Given the root of a binary tree, invert the tree, and return its root.
https://www.youtube.com/watch?v=ck23lNqbLjI  //Queue
 

Example 1:


Input: root = [4,2,7,1,3,6,9]
Output: [4,7,2,9,6,3,1]
Example 2:


Input: root = [2,1,3]
Output: [2,3,1]
Example 3:

Input: root = []
Output: []
 

Constraints:

The number of nodes in the tree is in the range [0, 100].
-100 <= Node.val <= 100 */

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
 * @return {TreeNode}
 */
/* var invertTree = function(root) {
    if(root===null)
        return null;

    const left = invertTree(root.left);
    const right = invertTree(root.right);

    root.left = right;
    root.right = left;

    return root;
}; */

var invertTree = (root) => {
    const isBaseCase = root === null;
    if (isBaseCase) return root;
    //console.log(root)
     //  console.log(root.length)
    //console.log([ root ])
    //console.log([ root ].length)
    bfs([ root ]);

    return root;
}

const bfs = (queue) => {
    while (queue.length) {
        for (let i = (queue.length - 1); 0 <= i; i--) {
            const node = queue.shift(); // Change the root to new node
            //console.log('--')
            //console.log(i)
            //console.log(node)
            const left = node.right;
            //console.log(left)
            const right = node.left;
            //console.log(right)
            node.left = left;
            node.right = right;

            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
    }
}

/* [4,2,7,1,3,6,9]
undefined
[ [4,2,7,1,3,6,9] ]
1
--
0
[4,2,7,1,3,6,9]
[7,6,9]
[2,1,3]
--
1
[7,6,9]
[9]
[6]
--
0
[2,1,3]
[3]
[1]
--
3
[9]
null
null
--
2
[6]
null
null
--
1
[3]
null
null
--
0
[1]
null
null */