/* 

Given the root of a binary search tree, and an integer k, return the kth smallest value (1-indexed) of all the values of the nodes in the tree.

Example 1:

Input: root = [3,1,4,null,2], k = 1
Output: 1
Example 2:

Input: root = [5,3,6,2,4,null,null,1], k = 3
Output: 3

Constraints:

The number of nodes in the tree is n.
1 <= k <= n <= 104
0 <= Node.val <= 104
 
Follow up: If the BST is modified often (i.e., we can do insert and delete operations) and you need to find the kth smallest frequently, how would you optimize? */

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
 * @param {number} k
 * @return {number}
 */
var kthSmallest = function(root, k) {
    const tn= inOrderTraverse(root);// Inorder traversal in a BST sort the number in ASC order
          console.log(tn);
          
          return tn[k-1];// kth smallest element as it's in the sorted format. (BST in order makes sorted)
      };
      
      const inOrderTraverse=(root,treeNode =[])=>{
          if(root===null) return null
      
          const root1= inOrderTraverse(root.left,treeNode);
          if(root) treeNode.push(root.val) //Add value
          
          const root2=inOrderTraverse(root.right,treeNode);
          
          return treeNode;
      
      }