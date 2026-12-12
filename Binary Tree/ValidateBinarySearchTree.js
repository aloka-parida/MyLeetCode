/*  https://www.youtube.com/watch?v=sLoZJ2E4ZDs 

Given the root of a binary tree, determine if it is a valid binary search tree (BST).

A valid BST is defined as follows:

The left 
subtree
 of a node contains only nodes with keys less than the node's key.
The right subtree of a node contains only nodes with keys greater than the node's key.
Both the left and right subtrees must also be binary search trees.
 

Example 1:


Input: root = [2,1,3]
Output: true
Example 2:


Input: root = [5,1,4,null,null,3,6]
Output: false
Explanation: The root node's value is 5 but its right child's value is 4.
 

Constraints:

The number of nodes in the tree is in the range [1, 104].
-231 <= Node.val <= 231 - 1 */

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
 * @return {boolean}
 */
var isValidBST = function(root) {
    

    const tn= inOrderTraverse(root); //It will sort the BST
    console.log(tn);
    for(i=1; i<tn.length; i++){
        if(tn[i]<tn[i-1]) // if curr<prev it's not sorted means no BST
            return false;
    }
    return true;
};

const inOrderTraverse=(root,treeNode =[])=>{
    if(root===null) return
    const root1= inOrderTraverse(root.left,treeNode);
    if(root) treeNode.push(root.val) //Add value
    const root2=inOrderTraverse(root.right,treeNode);

    return treeNode;

}

/**[ 1, 5, 3, 4, 6 ] */