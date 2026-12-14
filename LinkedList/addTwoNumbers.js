/*
You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.
You may assume the two numbers do not contain any leading zero, except the number 0 itself.

 

Example 1:


Input: l1 = [2,4,3], l2 = [5,6,4]
Output: [7,0,8]
Explanation: 342 + 465 = 807.
Example 2:

Input: l1 = [0], l2 = [0]
Output: [0]
Example 3:

Input: l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]
Output: [8,9,9,9,0,0,0,1]
*/
/**
 * Add Two Numbers
 *
 * Each linked list stores a number in reverse order.
 *
 * Example:
 * l1 = 2 -> 4 -> 3  (342)
 * l2 = 5 -> 6 -> 4  (465)
 *
 * Result:
 * 7 -> 0 -> 8       (807)
 *
 * Time Complexity: O(max(m, n))
 * Space Complexity: O(max(m, n))
 */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */

 function ListNode(val, next) {
     this.val = (val===undefined ? 0 : val)
      this.next = (next===undefined ? null : next)
}

var addTwoNumbers = function(l1, l2) {  
    let carry=0;
    // Dummy node simplifies list construction.
    // Avoids special handling for first node.
    let head= new ListNode(0);
    // Pointer used to build the result list.
    let retlist= head;
    while(l1 || l2){
        let l1val= l1 ? l1.val : 0
        let l2val= l2 ? l2.val : 0
       // console.log('l1val  ' + l1val)
       // console.log('l2val  ' + l2val)
       
        let sum= l1val+l2val+carry;
        carry=0;
        if(sum>9){
            sum=sum % 10;
            carry=1
        }
        // Create new node containing current digit.
        retlist.next=new ListNode(sum)
        // Move result pointer forward.
        retlist=retlist.next;
        if(l1) l1=l1.next
        if(l2) l2=l2.next
    }
    if(carry) retlist.next=new ListNode(carry)
    return head.next;
}

// let ln2=new ListNode(0)
// ln2.next=new ListNode(4)
// let ln1=new ListNode(0)
// ln1.next=new ListNode(2)
// ln1.next=new ListNode(4)
// ln1.next=new ListNode(7)

// console.log(addTwoNumbers(ln1,ln2))



