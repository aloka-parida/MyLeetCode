/* 
Given head, the head of a linked list, determine if the linked list has a cycle in it.

There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer. Internally, pos is used to denote the index of the node that tail's next pointer is connected to. Note that pos is not passed as a parameter.

Return true if there is a cycle in the linked list. Otherwise, return false.

 

Example 1:


Input: head = [3,2,0,-4], pos = 1
Output: true
Explanation: There is a cycle in the linked list, where the tail connects to the 1st node (0-indexed).
Example 2:


Input: head = [1,2], pos = 0
Output: true
Explanation: There is a cycle in the linked list, where the tail connects to the 0th node.
Example 3:


Input: head = [1], pos = -1
Output: false
Explanation: There is no cycle in the linked list.
 

Constraints:

The number of the nodes in the list is in the range [0, 104].
-105 <= Node.val <= 105
pos is -1 or a valid index in the linked-list.
 

Follow up: Can you solve it using O(1) (i.e. constant) memory? 
use Floyd's Tortoise and Hare algorithm. Two pointers start at the head. The slow pointer moves one step and the fast pointer moves two steps. If a cycle exists, the fast pointer will eventually catch the slow pointer because it gains one node per iteration inside the cycle. If the fast pointer reaches null, the list has no cycle. This gives O(n) time complexity and O(1) space complexity.
*/
/*
             * Why does this work?
             *
             * Assume:
             * Slow moves 1 step per iteration.
             * Fast moves 2 steps per iteration.
             *
             * Once both pointers enter the cycle:
             * - Fast gains 1 node on slow every iteration.
             * - Relative speed = 2 - 1 = 1.
             *
             * Since the distance between them decreases by
             * 1 node each iteration inside the cycle,
             * fast will eventually catch slow.
             *
             * Maximum time to meet is the length of the cycle.
             */
/**
 * Definition for singly-linked list.
 * function ListNode(val) {
 *     this.val = val;
 *     this.next = null;
 * }
 */

/**
 * @param {ListNode} head
 * @return {boolean}
 */
var hasCycle = function(head) {
    let [slow, fast] = [head,head];
    while (fast && fast.next){
        slow= slow.next;
        fast=fast.next.next;
        // Slow pointer moves one node at a time. Fast pointer moves two nodes at a time. If they meet, a cycle exists.
        if(slow==fast){ // 2-1 so each cycle the diff is one so it will take max the length time to reach slow.
            return true;
            break;
        }


    }
    return false;
};