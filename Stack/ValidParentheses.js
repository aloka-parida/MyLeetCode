/*  Neetcode
Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

An input string is valid if:

Open brackets must be closed by the same type of brackets.
Open brackets must be closed in the correct order.
Every close bracket has a corresponding open bracket of the same type.
 

Example 1:

Input: s = "()"
Output: true
Example 2:

Input: s = "()[]{}"
Output: true
Example 3:

Input: s = "(]"
Output: false
 

Constraints:

1 <= s.length <= 104
s consists of parentheses only '()[]{}'. */

/**
 * @param {string} s
 * @return {boolean}
 */
var isValidParenthesis = function(s) {
    stack=[];
    let map = {"}" : "{", "]" : "[", ")" : "("} //Object property

    for(let i=0; i<s.length; i++){
        //console.log(s[i]);
        if(s[i] in map){ //Closing bracket
            if(stack[stack.length-1]===map[s[i]])// as we are removing items check for stack length-1
                stack.pop();
            else
                return false;
        }
        else{
            stack.push(s[i])
        }
    }
    //console.log('stack.length');
    return stack.length==0? true : false;
};

s = "(){{]}"
console.log(isValidParenthesis(s))