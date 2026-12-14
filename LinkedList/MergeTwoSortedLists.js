/* 
You are given the heads of two sorted linked lists list1 and list2.
Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists.
Return the head of the merged linked list.

 
Example 1:

Input: list1 = [1,2,4], list2 = [1,3,4]
Output: [1,1,2,3,4,4]
Example 2:

Input: list1 = [], list2 = []
Output: []
Example 3:

Input: list1 = [], list2 = [0]
Output: [0]
 

Constraints:

The number of nodes in both lists is in the range [0, 50].
-100 <= Node.val <= 100
Both list1 and list2 are sorted in non-decreasing order. */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} list1
 * @param {ListNode} list2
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
 * @param {ListNode} list1
 * @param {ListNode} list2
 * @return {ListNode}
 */

var mergeTwoLists = function(list1, list2) {
    let sentinel = tail = new ListNode();

    while (list1 && list2) {/* Time O(N + M) */
    // Compare current nodes of both lists
        const isL2Greater = list1.val <= list2.val;
        const isL2Less = list2.val < list1.val;

        if (isL2Greater) {
            // Connect current list1 node to the merged list
            tail.next = list1;
            // Move list1 pointer forward
            list1 = list1.next;
            //console.log(list1);
        }

        if (isL2Less) {
            tail.next = list2;
            list2 = list2.next;
        }
        // Move tail forward to the newly added node
        tail = tail.next;
    }
    // At this point one list has been fully processed.
    // Attach whichever list still has nodes remaining.
    //
    // Example:
    // list1 = null
    // list2 = 4 -> 5 -> 6
    //
    // OR
    //
    // list1 = 4 -> 5 -> 6
    // list2 = null
    //
    // Since the remaining nodes are already sorted,
    // we can attach them directly.
    tail.next = list1 || list2;

    // sentinel points to dummy node
    // sentinel.next points to actual merged list head
    return sentinel.next;
};


/*
List1=[1,2,4] List2=[1,3,4]
1  1    Inside isL2Greater   [1,2,4]  [0,1,2,4]  [2,4]  [0,1,2,4]
2  1    Inside isL2Less [1,3,4] [1,1,3,4]   [3,4]   [0,1,1,3,4]
2  3    Inside isL2Greater  [2,4]   [1,2,4] [4] [0,1,1,2,4]
4  3    Inside isL2Less [3,4]   [2,3,4] [4] [0,1,1,2,3,4]
4  4    Inside isL2Greater  [4] [3,4]   null    [0,1,1,2,3,4]
 1 null
[4]
[4]
[1,1,2,3,4,4]
[0,1,1,2,3,4,4]
*/