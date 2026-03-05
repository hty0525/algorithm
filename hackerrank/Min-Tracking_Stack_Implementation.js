// Min-Tracking Stack Implementation
// Implement a stack that supports push, pop, top, and getMin operations in O(1) time, where getMin returns the minimum element.

// Example

// Input

// n = 10
// operations = ['push 2', 'push 0', 'push 3', 'push 0', 'getMin', 'pop', 'getMin', 'pop', 'top', 'getMin']
// Output

// [0,0,0,0]
// Explanation

// - push 2 → stack = [2], min = 2 2.
// - push 0 → stack = [2,0], min = 0 3.
// - push 3 → stack = [2,0,3], min = 0 4.
// - push 0 → stack = [2,0,3,0], min = 0 5.
// - getMin → returns 0 6.
// - pop → removes 0, stack = [2,0,3], min = 0 7.
// - getMin → returns 0 8.
// - pop → removes 3, stack = [2,0], min = 0 9.
// - top → returns 0 10. getMin → returns 0
// Input Format

// operations: array of n number of operations, each matching exactly one of:
// "push x" where x is an integer and 0 <= x <= 100
// "pop"
// "top"
// "getMin"
// The next n lines contain the value of elements in the array.
// At any point in the sequence, the number of "pop" operations performed so far must be strictly less than the number of preceding "push" operations (so that the stack is never empty when "pop", "top", or "getMin" is called).
// Constraints

// For each "push x" operation, 0 <= x <= 100 and x is an integer
// Each entry in operations must match the pattern ^(push \d+|pop|top|getMin)$
// pop, top, and getMin operations are only invoked when the stack is non-empty
// Total number of push operations <= n where n is the length of operations array
// Output Format

// An integer array of length equal to the total number of "top" and "getMin" operations in the input
// Sample Input 0

// 2
// push 5
// getMin
// Sample Output 0

// 5
// Sample Input 1

// 2
// push 0
// top
// Sample Output 1

// 0

function processCouponStackOperations(operations) {
  const result = [];
  const stack = [];
  const minStack = [];

  for (const i of operations) {
    if (i.startsWith('push')) {
      const value = Number(i.split(' ')[1]);
      stack.push(value);
      minStack.push(Math.min(value, minStack[minStack.length - 1] ?? value));
    } else if (i.startsWith('pop')) {
      stack.pop();
      minStack.pop();
    } else if (i.startsWith('top')) {
      result.push(stack[stack.length - 1]);
    } else if (i.startsWith('getMin')) {
      // 최초에는 minStack이 없었고, stack에서 가장 작은 값을 넣어줌
      // 근데 그렇게 하면 ...stack을 사용하기 때문에 O(1)이 아닌 O(n)이 됨
      // 그래서 minStack을 사용하여 O(1)로 해결
      result.push(minStack[minStack.length - 1]);
    }
  }

  return result;
}

const operations = [
  'push 2',
  'push 0',
  'push 3',
  'push 0',
  'getMin',
  'pop',
  'getMin',
  'pop',
  'top',
  'getMin',
];

processCouponStackOperations(operations);
