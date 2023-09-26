/* Given the head of a singly linked list, reverse the list, and return the reversed list.

 

Example 1:


Input: head = [1,2,3,4,5]
Output: [5,4,3,2,1]
Example 2:


Input: head = [1,2]
Output: [2,1]
Example 3:

Input: head = []
Output: [] */


 // Definition for singly-linked list.
 function ListNode(val, next) {
     this.val = (val===undefined ? 0 : val)
     this.next = (next===undefined ? null : next)
 }

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var reverseList = function(head) {
    let [prev, curr, next] = [null, head, null]
    while (curr) {/* Time O(N) */
    //console.log(curr);
    next = curr.next;
    //console.log(next);
    curr.next = prev;
    //console.log(prev);
    prev = curr;
    //console.log(prev);
    curr = next;
}

return prev;

};

/*
[1,2,3,4,5]
[2,3,4,5]
null
[1]
[2,3,4,5]
[3,4,5]
[1]
[2,1]
*/
/* let ln1=new ListNode(1)
ln1.next=new ListNode(2)
ln1.next=new ListNode(3)
ln1.next=new ListNode(4)
ln1.next=new ListNode(5) */
head = [1,2,3,4,5]
console.log(reverseList(head))