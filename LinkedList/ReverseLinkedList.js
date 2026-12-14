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
/*
To resolve this reverse the pointers. First node next should be null instead of last node. 
2nd node pointer should point to first node etc.

For every node, I save the next node, reverse the current node's pointer, 
and then advance my pointers. This prevents me from losing access to the remaining list 
while reversing it in-place.

next = curr.next;   // Save
curr.next = prev;   // Reverse
prev = curr;        // Move
curr = next;        // Move

/*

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
    // Process every node once. Once curr null end of linked list.
    while (curr) {/* Time O(N) */
    // #1 Save the next node before breaking the link
    next = curr.next;
    // #2 Reverse the link
    curr.next = prev;
    // #3 Move prev one step forward
    prev = curr;
    // #4 Move curr one step forward
    curr = next;
}
// prev becomes the new head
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