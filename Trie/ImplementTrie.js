/*  NeetCode

A trie (pronounced as "try") or prefix tree is a tree data structure used to efficiently store and retrieve keys in a dataset of strings. There are various applications of this data structure, such as autocomplete and spellchecker.

Implement the Trie class:

Trie() Initializes the trie object.
void insert(String word) Inserts the string word into the trie.
boolean search(String word) Returns true if the string word is in the trie (i.e., was inserted before), and false otherwise.
boolean startsWith(String prefix) Returns true if there is a previously inserted string word that has the prefix prefix, and false otherwise.
 

Example 1:

Input
["Trie", "insert", "search", "search", "startsWith", "insert", "search"]
[[], ["apple"], ["apple"], ["app"], ["app"], ["app"], ["app"]]
Output
[null, null, true, false, true, null, true]

Explanation
Trie trie = new Trie();
trie.insert("apple");
trie.search("apple");   // return True
trie.search("app");     // return False
trie.startsWith("app"); // return True
trie.insert("app");
trie.search("app");     // return True
 

Constraints:

1 <= word.length, prefix.length <= 2000
word and prefix consist only of lowercase English letters.
At most 3 * 104 calls in total will be made to insert, search, and startsWith. */


class TrieNode{
    constructor(){
        this.children = {};
        this.isWord = false;
    }
}
class Trie {
    constructor(){
     this.root= new TrieNode();
    }


/** 
 * @param {string} word
 * @return {void}
 */
insert = function(word, node = this.root) {
    for(let char of word){
        const child= node.children[char] || new TrieNode();
        node.children[char] = child;
        node=child;
    }
    node.isWord = true;
};

/** 
 * @param {string} word
 * @return {boolean}
 */
search = function(word, node = this.root) {
    for(let char of word){
        const child = node.children[char] || null
        console.log(child)
        if(!child) return false
        node=child;
    }
    return node.isWord;
};

/** 
 * @param {string} prefix
 * @return {boolean}
 */
startsWith = function(prefix, node = this.root) {
    for (const char of prefix) {
            const child = node.children[char] || null;

            if (!child) return false;

            node = child;
        }

        return true;
}
};

/** 
 * Your Trie object will be instantiated and called as such:
 * var obj = new Trie()
 * obj.insert(word)
 * var param_2 = obj.search(word)
 * var param_3 = obj.startsWith(prefix)
 */
/*

https://www.youtube.com/watch?v=cCA-kbcE89k

var Trie = function() {
    this.root = {}
};


Trie.prototype.insert = function(word) {
    let map = this.root
    for (let c of word) {
        if (!map[c]) {
            map[c] = {} 
        }
        map = map[c]
        if (!map['isEnd']) map['isEnd'] = false
    }
    map['isEnd'] = true
};


Trie.prototype.search = function(word) {
    let map =this.root
    for (let c of word) {
        if (!map[c]) return false
        map = map[c]
    }
    return map['isEnd']
};


Trie.prototype.startsWith = function(prefix) {
    let map =this.root
    for (let c of prefix) {
        if (!map[c]) return false
        map = map[c]
    }
    return true
};*/

/** 
 * Your Trie object will be instantiated and called as such:
 * var obj = new Trie()
 * obj.insert(word)
 * var param_2 = obj.search(word)
 * var param_3 = obj.startsWith(prefix)
 */ 