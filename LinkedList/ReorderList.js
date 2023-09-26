/**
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
    console.log(head);
    const mid = getMid(head);           /* Time O(N) */
    console.log('head');
    console.log(head);
    const reversedFromMid = reverse(mid);/* Time O(N) */
    console.log(head);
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
    console.log(curr)
    console.log(prev)
    return prev;
}

const reorder = (l1, l2) => {
    let [ first, next, second ] = [ l1, null, l2 ];
    console.log(l1)
    while (second.next) {              /* Time O(N) */
        console.log('************')
        next = first.next;
        console.log(next)
        first.next = second;
        console.log(first)
        first = next;
        console.log(first)
        next = second.next;
        console.log(next)
        second.next = first;
        console.log(second)
        second = next;
        console.log(second)
        console.log('----------')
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