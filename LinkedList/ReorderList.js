/**
 * 
You are given the head of a singly linked-list. The list can be represented as:

L0 → L1 → … → Ln - 1 → Ln
Reorder the list to be on the following form:

L0 → Ln → L1 → Ln - 1 → L2 → Ln - 2 → …
You may not modify the values in the list's nodes. Only nodes themselves may be changed.

 

Example 1:


Input: head = [1,2,3,4]
Output: [1,4,2,3]
Example 2:


Input: head = [1,2,3,4,5]
Output: [1,5,2,4,3]
 

Constraints:

The number of nodes in the list is in the range [1, 5 * 104].
1 <= Node.val <= 1000


 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {void} Do not return anything, modify head in-place instead.
 */
//https://www.youtube.com/watch?v=uAnzBimlCKA
/* var reorderList = function(head) { // Using Stack
    const stack = [];
    let node=head;
    while(node){
        stack.push(node);
        node=node.next;
    }

    for(let i=0;i<stack.length;i++){
        
        let r = stack.length-1-i;
        if(i>=r){
            stack[i].next = null;
            break;
        }
        stack[i].next = stack[r];
        stack[r].next = stack[i+1];
    }
    return head;
}; */


var reorderList = function(head) {
    //console.log(head);
    const mid = getMid(head);           /* Time O(N) */
    //console.log('head');
    //console.log(head);
    const reversedFromMid = reverse(mid);/* Time O(N) */
    //console.log(head);
    reorder(head, reversedFromMid);      /* Time O(N) */
};

const getMid = (head) => {
    let [ slow, fast ] = [ head, head ];

    while (fast && fast.next) {         /* Time O(N) */
        slow = slow.next;
        fast = fast.next.next;
    }
    console.log(slow)
    return slow;
}

const reverse = (head) => {
    let [ prev, curr, next ] = [ null, head, null ];

    while (curr) {                      /* Time O(N) */
        next = curr.next;
        curr.next = prev;

        prev = curr;
        curr = next;
    }
    //console.log(curr)
    //console.log(prev)
    return prev;
}

const reorder = (l1, l2) => {
    let [ first, next, second ] = [ l1, null, l2 ];
    console.log(l1)
    while (second.next) {       //as second is alwaus<= first       /* Time O(N) */
        //console.log('************')
        next = first.next;
        //console.log(next)
        first.next = second;
        //console.log(first)
        first = next;
        //console.log(first)
        next = second.next;
        //console.log(next)
        second.next = first;
        //console.log(second)
        second = next;
        //console.log(second)
        //console.log('----------')
    }
}

/*
Input : [1,2,3,4]


[1,2,3,4]
[3,4]
head
[1,2,3,4]
null
[4,3]
[1,2,3]
[1,2,3]
************
[2,3]
[1,4,3]
[2,3]
[3]
[4,2,3]
[3]
---------- */