/* https://www.youtube.com/watch?v=o2LEC2NEVuk

Given the root of a binary tree, return its maximum depth.

A binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.

Example 1:


Input: root = [3,9,20,null,null,15,7]
Output: 3
Example 2:

Input: root = [1,null,2]
Output: 2
 

Constraints:

The number of nodes in the tree is in the range [0, 104].
-100 <= Node.val <= 100 */

/* var maxDepth = function(root) {
    if(root===null)  return 0

    left= maxDepth(root.left);
    right = maxDepth(root.right);
    console.log('----------')
    console.log(left)
    console.log(right)
    const height = Math.max(left,right)
   return  height +1;

}; */
/**
----------
0
0
----------
0
0
----------
0
0
----------
0
1
----------
0
2
 */

/* var maxDepth = function(root) {
    if(root===null)  return 0

    const height = bfs([[root,0]])
    return height;

};

const bfs = (queue, height = 0) => {
    while(queue.length){
        for(let i=(queue.length-1); 0<=i; i--){
            //console.log(i)
           // console.log(queue)
            //console.log('-----')
            const [root, depth] = queue.shift();
             height = Math.max(height, (depth+1))
            if(root.left) queue.push([root.left, depth+1])
            if(root.right) queue.push([root.right, depth+1])
            
        }
    }
    return height;
}; */

var maxDepth = function(root) {
    if (root===null) return []
       let queue = [root]
       let height=0
       while(queue.length){
           for (let i = (queue.length - 1); 0 <= i; i--) {
               const node = queue.shift(); // Time O(N) ... This can be O(1) if we use an actual queue data structure
               if (node.left) queue.push(node.left);
               if (node.right) queue.push(node.right);
   
           }
           height++
       }
       return height;
   };

/**
 * [3,9,20,null,null,15,7]
 * 
 * 0
[ [ [3,9,20,null,null,15,7], 0 ] ]
-----
1
[ [ [9], 1 ], [ [20,15,7], 1 ] ]
-----
0
[ [ [20,15,7], 1 ] ]
-----
1
[ [ [15], 2 ], [ [7], 2 ] ]
-----
0
[ [ [7], 2 ] ]
-----
 */