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


/**
 * Find the midpoinr
 * Reverse the second half
 * Join them again
 */

/*
e.x 1 → 2 → 3 → 4 → 5. Mid will be (3). reverse(3).
First half :  1 → 2 → 3.  reverse 2nd half: 5 → 4 → 3 
Notice 3 exists in both chains because we never disconnected the first half. 
That's okay because the merge logic handles it.

Reorder logic:
Initial step:
first  = 1
second = 5

Save first.next:        next = first.next;  next=2
Link first -> second:   first.next = second;  1->5
Move first:             first = next;  first = 2

Save first.next:        next = second.next;  next=4
Link second -> first:   second.next = first;  1->5->2
Move second:            second = next;   second = 4

Current State after 1st iteration:

1 → 5 → 2

first  = 2
second = 4

Iteration 2
next = first.next;  next = 3
first.next = second;  1 → 5 → 2 → 4
first = next;  first = 3
next = second.next;  next = 3
second.next = first;   1 → 5 → 2 → 4 → 3
second = next;  second = 3

Now second.next === null so loop stops


*/
/*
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
    // Step 1: Find middle node
    const mid = getMid(head);           /* Time O(N) */
    // Step 2: Reverse second half. Mid is the middle node. So start from middlenode and reverse te rmaining
    const reversedFromMid = reverse(mid);/* Time O(N) */
    // Step 3: Merge first half and reversed half
    reorder(head, reversedFromMid);      /* Time O(N) */
};

const getMid = (head) => {
    let [ slow, fast ] = [ head, head ];

    while (fast && fast.next) {         /* Time O(N) */
        slow = slow.next;
        fast = fast.next.next;
    }
    // slow ends at middle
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
        // save first list next node
        next = first.next;
        // insert node from second list
        first.next = second;
        // move first pointer
        first = next;
        // save second list next node
        next = second.next;
        // connect second node to first node
        second.next = first;
        // move second pointer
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