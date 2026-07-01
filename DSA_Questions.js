// ===== BASIC DSA QUESTIONS IN JAVASCRIPT =====

console.log("=== BASIC DSA PRACTICE QUESTIONS ===\n");

// ===== 1. ARRAY PROBLEMS =====

// Q1: Find the largest element in an array
// Input: [3, 7, 2, 9, 1]
// Output: 9
function findLargest(arr) {
    // Your code here
    let max = arr[0];
    for(let i = 1; i < arr.length; i++) {
        if(arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// Q2: Reverse an array
// Input: [1, 2, 3, 4, 5]
// Output: [5, 4, 3, 2, 1]
function reverseArray(arr) {
    // Your code here
    let reversed = [];
    for(let i = arr.length - 1; i >= 0; i--) {
        reversed.push(arr[i]);
    }
    return reversed;
}

// Q3: Find second largest element
// Input: [3, 7, 2, 9, 1]
// Output: 7
function findSecondLargest(arr) {
    // Your code here - Try to solve this!
    if(arr.length < 2) return null;
    
    let first = Math.max(arr[0], arr[1]);
    let second = Math.min(arr[0], arr[1]);
    
    for(let i = 2; i < arr.length; i++) {
        if(arr[i] > first) {
            second = first;
            first = arr[i];
        } else if(arr[i] > second && arr[i] !== first) {
            second = arr[i];
        }
    }
    return second;
}

// ===== 2. STRING PROBLEMS =====

// Q4: Check if string is palindrome
// Input: "racecar"
// Output: true
// Input: "hello"
// Output: false
function isPalindrome(str) {
    // Your code here
    str = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    let left = 0, right = str.length - 1;
    
    while(left < right) {
        if(str[left] !== str[right]) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}

// Q5: Count vowels in a string
// Input: "hello world"
// Output: 3
function countVowels(str) {
    // Your code here
    const vowels = 'aeiouAEIOU';
    let count = 0;
    for(let char of str) {
        if(vowels.includes(char)) {
            count++;
        }
    }
    return count;
}

// Q6: Remove duplicates from string
// Input: "programming"
// Output: "progamin"
function removeDuplicates(str) {
    // Your code here - Try to solve this!
    let result = '';
    let seen = new Set();
    
    for(let char of str) {
        if(!seen.has(char)) {
            seen.add(char);
            result += char;
        }
    }
    return result;
}

// ===== 3. SEARCHING ALGORITHMS =====

// Q7: Linear Search
// Input: ([3, 7, 2, 9, 1], 7)
// Output: 1 (index of 7)
// Input: ([3, 7, 2, 9, 1], 5)
// Output: -1 (not found)
function linearSearch(arr, target) {
    // Your code here
    for(let i = 0; i < arr.length; i++) {
        if(arr[i] === target) {
            return i;
        }
    }
    return -1;
}

// Q8: Binary Search (for sorted arrays)
// Input: ([1, 2, 3, 7, 9], 7)
// Output: 3 (index of 7)
// Input: ([1, 2, 3, 7, 9], 5)
// Output: -1 (not found)
function binarySearch(arr, target) {
    // Your code here - Try to solve this!
    let left = 0, right = arr.length - 1;
    
    while(left <= right) {
        let mid = Math.floor((left + right) / 2);
        
        if(arr[mid] === target) {
            return mid;
        } else if(arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return -1;
}

// ===== 4. SORTING ALGORITHMS =====

// Q9: Bubble Sort
// Input: [64, 34, 25, 12, 22]
// Output: [12, 22, 25, 34, 64]
function bubbleSort(arr) {
    // Your code here
    let n = arr.length;
    for(let i = 0; i < n - 1; i++) {
        for(let j = 0; j < n - i - 1; j++) {
            if(arr[j] > arr[j + 1]) {
                // Swap elements
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
    return arr;
}

// Q10: Selection Sort
// Input: [64, 34, 25, 12, 22]
// Output: [12, 22, 25, 34, 64]
function selectionSort(arr) {
    // Your code here - Try to solve this!
    let n = arr.length;
    
    for(let i = 0; i < n - 1; i++) {
        let minIndex = i;
        
        for(let j = i + 1; j < n; j++) {
            if(arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }
        
        if(minIndex !== i) {
            [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
        }
    }
    return arr;
}

// ===== 5. MATHEMATICAL PROBLEMS =====

// Q11: Check if number is prime
// Input: 17
// Output: true
// Input: 15
// Output: false
function isPrime(num) {
    // Your code here
    if(num <= 1) return false;
    if(num <= 3) return true;
    if(num % 2 === 0 || num % 3 === 0) return false;
    
    for(let i = 5; i * i <= num; i += 6) {
        if(num % i === 0 || num % (i + 2) === 0) {
            return false;
        }
    }
    return true;
}

// Q12: Factorial using recursion
// Input: 5
// Output: 120 (5! = 5×4×3×2×1)
// Input: 0
// Output: 1
function factorial(n) {
    // Your code here
    if(n <= 1) return 1;
    return n * factorial(n - 1);
}

// Q13: Fibonacci sequence
// Input: 10
// Output: 55 (10th Fibonacci number)
// Input: 6
// Output: 8 (sequence: 0,1,1,2,3,5,8)
function fibonacci(n) {
    // Your code here - Try to solve this!
    if(n <= 1) return n;
    
    let a = 0, b = 1;
    for(let i = 2; i <= n; i++) {
        let temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}

// ===== 6. PRACTICE CHALLENGES =====

// Q14: Find missing number in array (1 to n)
// Input: ([1, 2, 4, 5], 5)
// Output: 3 (missing number from 1 to 5)
// Input: ([1, 3, 4, 5, 6], 6)
// Output: 2
function findMissingNumber(arr, n) {
    // Array contains numbers 1 to n with one missing
    // Your code here - Try to solve this!
    let expectedSum = (n * (n + 1)) / 2;
    let actualSum = arr.reduce((sum, num) => sum + num, 0);
    return expectedSum - actualSum;
}

// Q15: Two Sum Problem
// Input: ([2, 7, 11, 15], 9)
// Output: [0, 1] (indices of 2 and 7)
// Input: ([3, 2, 4], 6)
// Output: [1, 2] (indices of 2 and 4)
function twoSum(nums, target) {
    // Find two numbers that add up to target
    // Your code here - Try to solve this!
    let map = new Map();
    
    for(let i = 0; i < nums.length; i++) {
        let complement = target - nums[i];
        if(map.has(complement)) {
            return [map.get(complement), i];
        }
        map.set(nums[i], i);
    }
    return [];
}

// ===== TEST CASES =====

console.log("=== TESTING THE FUNCTIONS ===\n");

// Test Array Problems
console.log("1. Largest in [3,7,2,9,1]:", findLargest([3,7,2,9,1]));
console.log("2. Reverse [1,2,3,4,5]:", reverseArray([1,2,3,4,5]));
console.log("3. Second largest in [3,7,2,9,1]:", findSecondLargest([3,7,2,9,1]));

// Test String Problems
console.log("4. Is 'racecar' palindrome?", isPalindrome("racecar"));
console.log("5. Vowels in 'hello world':", countVowels("hello world"));
console.log("6. Remove duplicates from 'programming':", removeDuplicates("programming"));

// Test Search
console.log("7. Linear search for 7 in [3,7,2,9,1]:", linearSearch([3,7,2,9,1], 7));
console.log("8. Binary search for 7 in [1,2,3,7,9]:", binarySearch([1,2,3,7,9], 7));

// Test Sort
console.log("9. Bubble sort [64,34,25,12,22]:", bubbleSort([64,34,25,12,22]));
console.log("10. Selection sort [64,34,25,12,22]:", selectionSort([64,34,25,12,22]));

// Test Math
console.log("11. Is 17 prime?", isPrime(17));
console.log("12. Factorial of 5:", factorial(5));
console.log("13. 10th Fibonacci number:", fibonacci(10));

// Test Challenges
console.log("14. Missing number in [1,2,4,5] (n=5):", findMissingNumber([1,2,4,5], 5));
console.log("15. Two sum [2,7,11,15] target 9:", twoSum([2,7,11,15], 9));

console.log("\n=== PRACTICE SUGGESTIONS ===");
console.log("1. Try to solve the functions marked with 'Try to solve this!'");
console.log("2. Optimize the solutions for better time/space complexity");
console.log("3. Add more test cases");
console.log("4. Implement iterative versions of recursive functions");
console.log("5. Try solving without looking at the solutions first!");

// ===== 7. ADVANCED ARRAY PROBLEMS =====

// Q16: Rotate array to the right by k steps
// Input: ([1, 2, 3, 4, 5, 6, 7], 3)
// Output: [5, 6, 7, 1, 2, 3, 4]
function rotateArray(nums, k) {
    // Your code here - Try to solve this!
    k = k % nums.length;
    return nums.slice(-k).concat(nums.slice(0, -k));
}

// Q17: Find all pairs with given sum
// Input: ([1, 5, 7, -1, 5], 6)
// Output: [[1, 5], [7, -1]]
function findPairsWithSum(arr, target) {
    let pairs = [];
    let seen = new Set();
    
    for(let num of arr) {
        let complement = target - num;
        if(seen.has(complement)) {
            pairs.push([complement, num]);
        }
        seen.add(num);
    }
    return pairs;
}

// Q18: Merge two sorted arrays
// Input: ([1, 3, 5], [2, 4, 6])
// Output: [1, 2, 3, 4, 5, 6]
function mergeSortedArrays(arr1, arr2) {
    let merged = [];
    let i = 0, j = 0;
    
    while(i < arr1.length && j < arr2.length) {
        if(arr1[i] <= arr2[j]) {
            merged.push(arr1[i]);
            i++;
        } else {
            merged.push(arr2[j]);
            j++;
        }
    }
    
    return merged.concat(arr1.slice(i)).concat(arr2.slice(j));
}

// Q19: Find intersection of two arrays
// Input: ([1, 2, 2, 1], [2, 2])
// Output: [2, 2]
function arrayIntersection(nums1, nums2) {
    // Your code here - Try to solve this!
    let map = new Map();
    let result = [];
    
    for(let num of nums1) {
        map.set(num, (map.get(num) || 0) + 1);
    }
    
    for(let num of nums2) {
        if(map.get(num) > 0) {
            result.push(num);
            map.set(num, map.get(num) - 1);
        }
    }
    
    return result;
}

// Q20: Remove duplicates from sorted array
// Input: [1, 1, 2, 2, 3, 4, 4]
// Output: [1, 2, 3, 4] (length = 4)
function removeDuplicatesFromArray(nums) {
    if(nums.length === 0) return 0;
    
    let i = 0;
    for(let j = 1; j < nums.length; j++) {
        if(nums[j] !== nums[i]) {
            i++;
            nums[i] = nums[j];
        }
    }
    return i + 1;
}

// ===== 8. ADVANCED STRING PROBLEMS =====

// Q21: Find first non-repeating character
// Input: "leetcode"
// Output: "l"
// Input: "loveleetcode"
// Output: "v"
function firstNonRepeatingChar(s) {
    let charCount = new Map();
    
    // Count frequency
    for(let char of s) {
        charCount.set(char, (charCount.get(char) || 0) + 1);
    }
    
    // Find first non-repeating
    for(let char of s) {
        if(charCount.get(char) === 1) {
            return char;
        }
    }
    return null;
}

// Q22: Check if two strings are anagrams
// Input: ("listen", "silent")
// Output: true
// Input: ("hello", "world")
// Output: false
function areAnagrams(str1, str2) {
    // Your code here - Try to solve this!
    if(str1.length !== str2.length) return false;
    
    let charCount = {};
    
    for(let char of str1) {
        charCount[char] = (charCount[char] || 0) + 1;
    }
    
    for(let char of str2) {
        if(!charCount[char]) return false;
        charCount[char]--;
    }
    
    return true;
}

// Q23: Longest common prefix
// Input: ["flower", "flow", "flight"]
// Output: "fl"
function longestCommonPrefix(strs) {
    if(strs.length === 0) return "";
    
    let prefix = strs[0];
    for(let i = 1; i < strs.length; i++) {
        while(strs[i].indexOf(prefix) !== 0) {
            prefix = prefix.substring(0, prefix.length - 1);
            if(prefix === "") return "";
        }
    }
    return prefix;
}

// Q24: Valid parentheses
// Input: "()[]{}"
// Output: true
// Input: "([)]"
// Output: false
function isValidParentheses(s) {
    // Your code here - Try to solve this!
    let stack = [];
    let map = {')': '(', '}': '{', ']': '['};
    
    for(let char of s) {
        if(char === '(' || char === '{' || char === '[') {
            stack.push(char);
        } else {
            if(stack.length === 0 || stack.pop() !== map[char]) {
                return false;
            }
        }
    }
    
    return stack.length === 0;
}

// ===== 9. LINKED LIST PROBLEMS =====

// Node class for linked list
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

// Q25: Reverse a linked list
// Input: 1->2->3->4->5
// Output: 5->4->3->2->1
function reverseLinkedList(head) {
    let prev = null;
    let current = head;
    
    while(current !== null) {
        let nextTemp = current.next;
        current.next = prev;
        prev = current;
        current = nextTemp;
    }
    
    return prev;
}

// Q26: Find middle of linked list
// Input: 1->2->3->4->5
// Output: 3
function findMiddle(head) {
    // Your code here - Try to solve this!
    let slow = head;
    let fast = head;
    
    while(fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    
    return slow;
}

// Q27: Detect cycle in linked list
// Input: 3->2->0->-4->2 (cycle exists)
// Output: true
function hasCycle(head) {
    let slow = head;
    let fast = head;
    
    while(fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        
        if(slow === fast) {
            return true;
        }
    }
    
    return false;
}

// ===== 10. TREE PROBLEMS =====

// Node class for binary tree
class TreeNode {
    constructor(val = 0, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

// Q28: Binary tree inorder traversal
// Input: Tree [1,null,2,3]
// Output: [1, 3, 2]
function inorderTraversal(root) {
    let result = [];
    
    function inorder(node) {
        if(node !== null) {
            inorder(node.left);
            result.push(node.val);
            inorder(node.right);
        }
    }
    
    inorder(root);
    return result;
}

// Q29: Maximum depth of binary tree
// Input: Tree [3,9,20,null,null,15,7]
// Output: 3
function maxDepth(root) {
    // Your code here - Try to solve this!
    if(root === null) return 0;
    
    let leftDepth = maxDepth(root.left);
    let rightDepth = maxDepth(root.right);
    
    return Math.max(leftDepth, rightDepth) + 1;
}

// Q30: Check if binary tree is symmetric
// Input: Tree [1,2,2,3,4,4,3]
// Output: true
function isSymmetric(root) {
    function isMirror(left, right) {
        if(left === null && right === null) return true;
        if(left === null || right === null) return false;
        
        return (left.val === right.val) &&
               isMirror(left.right, right.left) &&
               isMirror(left.left, right.right);
    }
    
    return root === null || isMirror(root.left, root.right);
}

// ===== 11. DYNAMIC PROGRAMMING =====

// Q31: Climbing stairs (Fibonacci variant)
// Input: 3
// Output: 3 (ways: 1+1+1, 1+2, 2+1)
function climbStairs(n) {
    // Your code here - Try to solve this!
    if(n <= 2) return n;
    
    let dp = new Array(n + 1);
    dp[1] = 1;
    dp[2] = 2;
    
    for(let i = 3; i <= n; i++) {
        dp[i] = dp[i-1] + dp[i-2];
    }
    
    return dp[n];
}

// Q32: Maximum subarray sum (Kadane's algorithm)
// Input: [-2,1,-3,4,-1,2,1,-5,4]
// Output: 6 (subarray [4,-1,2,1])
function maxSubArray(nums) {
    let maxSoFar = nums[0];
    let maxEndingHere = nums[0];
    
    for(let i = 1; i < nums.length; i++) {
        maxEndingHere = Math.max(nums[i], maxEndingHere + nums[i]);
        maxSoFar = Math.max(maxSoFar, maxEndingHere);
    }
    
    return maxSoFar;
}

// Q33: House robber problem
// Input: [2,7,9,3,1]
// Output: 12 (rob houses 0, 2, 4)
function rob(nums) {
    // Your code here - Try to solve this!
    if(nums.length === 0) return 0;
    if(nums.length === 1) return nums[0];
    
    let dp = new Array(nums.length);
    dp[0] = nums[0];
    dp[1] = Math.max(nums[0], nums[1]);
    
    for(let i = 2; i < nums.length; i++) {
        dp[i] = Math.max(dp[i-1], dp[i-2] + nums[i]);
    }
    
    return dp[nums.length - 1];
}

// ===== 12. GRAPH PROBLEMS =====

// Q34: Depth First Search (DFS)
// Input: graph = [[1,2],[0,2],[0,1,3],[2]], start = 0
// Output: [0, 1, 2, 3] (one possible DFS order)
function dfs(graph, start) {
    let visited = new Set();
    let result = [];
    
    function dfsHelper(node) {
        visited.add(node);
        result.push(node);
        
        for(let neighbor of graph[node]) {
            if(!visited.has(neighbor)) {
                dfsHelper(neighbor);
            }
        }
    }
    
    dfsHelper(start);
    return result;
}

// Q35: Breadth First Search (BFS)
// Input: graph = [[1,2],[0,2],[0,1,3],[2]], start = 0
// Output: [0, 1, 2, 3] (level-order traversal)
function bfs(graph, start) {
    // Your code here - Try to solve this!
    let visited = new Set();
    let queue = [start];
    let result = [];
    
    visited.add(start);
    
    while(queue.length > 0) {
        let node = queue.shift();
        result.push(node);
        
        for(let neighbor of graph[node]) {
            if(!visited.has(neighbor)) {
                visited.add(neighbor);
                queue.push(neighbor);
            }
        }
    }
    
    return result;
}

// ===== ADDITIONAL TEST CASES =====

console.log("\n=== TESTING ADDITIONAL FUNCTIONS ===\n");

// Test Advanced Array Problems
console.log("16. Rotate array [1,2,3,4,5,6,7] by 3:", rotateArray([1,2,3,4,5,6,7], 3));
console.log("17. Find pairs with sum 6 in [1,5,7,-1,5]:", findPairsWithSum([1,5,7,-1,5], 6));
console.log("18. Merge [1,3,5] and [2,4,6]:", mergeSortedArrays([1,3,5], [2,4,6]));
console.log("19. Intersection of [1,2,2,1] and [2,2]:", arrayIntersection([1,2,2,1], [2,2]));

// Test Advanced String Problems
console.log("21. First non-repeating in 'leetcode':", firstNonRepeatingChar("leetcode"));
console.log("22. Are 'listen' and 'silent' anagrams?", areAnagrams("listen", "silent"));
console.log("23. Longest common prefix of ['flower','flow','flight']:", longestCommonPrefix(["flower","flow","flight"]));
console.log("24. Is '()[]{}'  valid parentheses?", isValidParentheses("()[]{}")); 

// Test Dynamic Programming
console.log("31. Ways to climb 3 stairs:", climbStairs(3));
console.log("32. Max subarray sum in [-2,1,-3,4,-1,2,1,-5,4]:", maxSubArray([-2,1,-3,4,-1,2,1,-5,4]));
console.log("33. Max money from robbing [2,7,9,3,1]:", rob([2,7,9,3,1]));

// Test Graph Algorithms
let testGraph = [[1,2],[0,2],[0,1,3],[2]];
console.log("34. DFS from node 0:", dfs(testGraph, 0));
console.log("35. BFS from node 0:", bfs(testGraph, 0));

console.log("\n=== UPDATED PRACTICE SUGGESTIONS ===");
console.log("1. Master the basic patterns first (arrays, strings, searching, sorting)");
console.log("2. Practice linked list problems with pointer manipulation");
console.log("3. Understand tree traversals (inorder, preorder, postorder)");
console.log("4. Learn dynamic programming with simple problems first");
console.log("5. Practice graph algorithms (DFS, BFS) - foundation for many problems");
console.log("6. Time complexity analysis: O(1), O(log n), O(n), O(n log n), O(n²)");
console.log("7. Space complexity optimization techniques");
console.log("8. Try to solve each problem in multiple ways (iterative vs recursive)");
