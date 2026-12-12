/* 

  Given two non-empty arrays of integers, write a function that determines
  whether the second array is a subsequence of the first one.


  A subsequence of an array is a set of numbers that aren't necessarily adjacent
  in the array but that are in the same order as they appear in the array. For
  instance, the numbers [1, 3, 4] form a subsequence of the array
  [1, 2, 3, 4], and so do the numbers [2, 4]. Note
  that a single number in an array and the array itself are both valid
  subsequences of the array.

Sample Input
array = [5, 1, 22, 25, 6, -1, 8, 10]
sequence = [1, 6, -1, 10]

Sample Output
true */

function isValidSubsequence(array, sequence) {
    // Write your code here.
    let arrLen=array.length;
    let seqLen=sequence.length;
    let arrIdx=0;
    let seqIdx=0;
  
    while (arrIdx<arrLen && seqIdx<seqLen)
      {
        if(sequence[seqIdx]===array[arrIdx]){// Loop though array and check if all the the elements from sequence matches. As it's sequence all the match should be done in linear time
          seqIdx++;  // If matches moved to next
        }
        arrIdx++ // Everytime move next ** if seqIdx matches then next sequence will be compared with rest of the array
      }
    return seqIdx===seqLen;
  }