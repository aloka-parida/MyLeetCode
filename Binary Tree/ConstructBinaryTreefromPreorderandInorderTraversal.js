/*  JS Solution: https://www.youtube.com/watch?v=gadH7h5B2dc
Concept: https://www.youtube.com/watch?v=PbPS460rbMo

Given two integer arrays preorder and inorder where preorder is the preorder traversal of a binary tree and inorder is the inorder traversal of the same tree, construct and return the binary tree.

 

Example 1:


Input: preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]
Output: [3,9,20,null,null,15,7]
Example 2:

Input: preorder = [-1], inorder = [-1]
Output: [-1]
 

Constraints:

1 <= preorder.length <= 3000
inorder.length == preorder.length
-3000 <= preorder[i], inorder[i] <= 3000
preorder and inorder consist of unique values.
Each value of inorder also appears in preorder.
preorder is guaranteed to be the preorder traversal of the tree.
inorder is guaranteed to be the inorder traversal of the tree. */

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {number[]} preorder
 * @param {number[]} inorder
 * @return {TreeNode}
 */
var buildTree = function(preorder, inorder) {
    if( (!preorder.length) || (!inorder.length)) return null;

    let root= new TreeNode(preorder[0]);//PreOrder always have root at 0 index
    let mid= inorder.indexOf(root.val); // Find root and Splt to get left and right tree, as inorder root is always in middle
    root.left = buildTree(preorder.slice(1,mid+1), inorder.slice(0,mid))//Pre order root already considered so 1,mid+1
    root.right = buildTree(preorder.slice(mid+1), inorder.slice(mid+1))

    return root;
};

