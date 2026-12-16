/*
Given an integer array nums and an integer k, return the kth largest element in the array.

Note that it is the kth largest element in the sorted order, not the kth distinct element.

Can you solve it without sorting?

 

Example 1:

Input: nums = [3,2,1,5,6,4], k = 2
Output: 5
Example 2:

Input: nums = [3,2,3,1,2,4,5,5,6], k = 4
Output: 4

EXPLANATION *******************
k = 3
nums = [4,5,8,2] 

Remember that a Min Heap is stored as an array. heap = [4,5,8]
heap.peek()  
      4
    /   \
   5     8  
   The root is always heap[0]. So heap.peek() returns 4

   pop() removes the smallest element (the root) from the Min Heap.
   Heap Array [4,5,8,10]
       4
     /   \
    5     8
   /
 10
 root is 4 and the smallest element.
 Save 4 in a variable. Replace root with 10(Last element) then bubble down. Smallest child 5 will come to the root
       10
      /  \
     5    8
     
       5
      / \
    10   8



*/

class KthLargest {
  constructor(k, nums) {
    this.k = k;
    this.heap = new Heap();
    for (const n of nums) this.add(n);  //Calling add method
  }
  add(val) {
    this.heap.push(val);
    if (this.heap.size > this.k) this.heap.pop(); //remove the smallest
    return this.heap.peek(); //return the kth Largest
  }
}