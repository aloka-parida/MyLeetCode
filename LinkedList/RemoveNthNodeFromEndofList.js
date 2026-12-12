/* 

Given the head of a linked list, remove the nth node from the end of the list and return its head.

 

Example 1:


Input: head = [1,2,3,4,5], n = 2
Output: [1,2,3,5]
Example 2:

Input: head = [1], n = 1
Output: []
Example 3:

Input: head = [1,2], n = 1
Output: [1]
 

Constraints:

The number of nodes in the list is sz.
1 <= sz <= 30
0 <= Node.val <= 100
1 <= n <= sz
 

Follow up: Could you do this in one pass? */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} n
 * @return {ListNode}
 */
/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @param {number} n
 * @return {ListNode}
 */

var removeNthFromEnd = function(head, n) {
 
    const length=Nthlen(head,n);
    if(length<0) return head.next;
    const curr = moveNode(head, length);  /* Time O(N) */
    //console.log(curr)
    curr.next = curr.next.next; // 3 will point 5
    return head;
    
};

const Nthlen = (curr, n, len=0)=>{   // loop though the list node and determine the n-1th position. FYI Nth position from last
    while(curr){
        curr=curr.next;
        len++
    }
    return (len-n)-1; //2
}
const moveNode = (current, length) => { // go to the n-1th position
 while(length){
     //console.log(length)
    current=current.next;
    length--;
}
return current;
}

/*
Input [1,2,3,4,5]
2
1
[3,4,5]
 */