// Validate Properly Nested Brackets
// Given a string, check if all brackets ('()', '{}', '[]') are properly matched and nested. Return 1 if valid, otherwise return 0.

// Example

// Input

// code_snippet = if (a[0] > b[1]) { doSomething(); }
// Output

// 1
// Explanation

// All brackets are properly matched: '(' with ')', '[' with ']', and '{' with '}'. No mismatches or improper nesting.
// Input Format

// The function takes a single parameter, code_snippet, which is a STRING.
// Constraints

// 0 <= code_snippet.length <= 1000
// code_snippet consists of printable ASCII characters (character codes 32 to 126 inclusive)
// code_snippet may contain any combination of '(', ')', '{', '}', '[', ']', letters, digits, symbols, and whitespace
// code_snippet may be empty
// Output Format

// The function returns a BOOLEAN value, 1 for True and 0 for False.
// Sample Input 0

// int x = 42; // no brackets here
// Sample Output 0

// 1
// Sample Input 1

// () {} []
// Sample Output 1

// 1

// function areBracketsProperlyMatched(code_snippet) {
//   const snippet = {
//     '(': ')',
//     '[': ']',
//     '{': '}',
//   };

//   const stack = [];

//   for (const i of code_snippet) {
//     // ( { [ 이걸 스택에 쌓음
//     if (i === '(' || i === '{' || i === '[') {
//       stack.push(i);

//       // 그리고 이걸 만나면 확인후 빼주기
//     } else if (i === ')' || i === '}' || i === ']') {
//       // 괄호 만났는데 스택이 비어있으면 짝이 없는거니까 0 반환
//       if (stack.length === 0) {
//         return 0;
//       }

//       const popStack = stack.pop();
//       // 마찬가지로 Pop한 짝이 안맞으면 0 반환
//       if (snippet[popStack] !== i) {
//         return 0;
//       }
//     }
//   }

//   return stack.length === 0 ? 1 : 0;
// }

// 스택 마지막에 둘어온게 처음으로 나간다

function areBracketsProperlyMatched(code_snippet) {
  const snippet = {
    '{': '}',
    '(': ')',
    '[': ']',
  };

  const openBrackets = Object.keys(snippet);
  const closeBrackets = Object.values(snippet);

  const stack = [];

  for (const i of code_snippet) {
    if (openBrackets.includes(i)) {
      stack.push(i);
    } else if (closeBrackets.includes(i)) {
      // 닫힘이 있는데 스택이 0이면 잘못된 식
      if (stack.length === 0) {
        return 0;
      }
      const popStack = stack.pop();
      if (snippet[popStack] !== i) {
        return 0;
      }
    }
  }

  return stack.length === 0 ? 1 : 0;
}

console.log(areBracketsProperlyMatched('if (a[0] > b[1]) { doSomething(); }'));
