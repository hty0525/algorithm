// Check Palindrome by Filtering Non-Letters
// Given a string containing letters, digits, and symbols, determine if it reads the same forwards and backwards when considering only alphabetic characters (case-insensitive).

// Example

// Input

// code = A1b2B!a
// Output

// 1
// Explanation

// - Step 1: Extract only letters → ['A','b','B','a']
// - Step 2: Convert to lowercase → ['a','b','b','a']
// - Step 3: Compare sequence forward and backward: 'abba' == 'abba' → true
// Input Format

// A string code containing letters (A–Z, a–z), digits (0–9), and symbols
// Constraints

// 0 <= code.length <= 1000
// For all 0 <= i < code.length: 33 <= ASCII(code[i]) <= 126
// code contains only printable ASCII characters (letters, digits, symbols)
// Output Format

// Return a boolean value: 1 if true & 0 if false.
// Sample Input 0

// Z
// Sample Output 0

// 1
// Sample Input 1

// abc123cba
// Sample Output 1

// 1

// function isAlphabeticPalindrome(code) {
//   const letters = code.split('').filter((char) => {
//     return char.match(/[a-zA-Z]/);
//   });

//   const lowwerCase = letters.map((char) => char.toLowerCase());
//   const reversed = [...lowwerCase].reverse();

//   const lowwerString = lowwerCase.join('');
//   const reversedString = reversed.join('');

//   return lowwerString === reversedString ? 1 : 0;
// }

// const code = 'A1b2B!a';

// console.log(isAlphabeticPalindrome(code));

// AI가 추천한 방식
// function isAlphabeticPalindrome(code) {
//   // 1. 알파벳만 걸러내서 소문자로 변환한 배열 만들기
//   const letters = code
//     .toLowerCase()
//     .split('')
//     .filter(char => /[a-z]/.test(char));

//   2. 두 포인터로 비교하기
//   투포인터를 하는 이유는 조기 종료도 가능하기 때문에 효율적이다.
//   let left = 0;
//   let right = letters.length - 1;

//   while (left < right) {
//     if (letters[left] !== letters[right]) {
//       return 0; // 다르면 바로 땡!
//     }
//     left++;
//     right--;
//   }

//   return 1; // 끝까지 무사히 통과하면 통과!

// }

// 복습

function isAlphabeticPalindrome(code) {
  const letters = code
    .toLowerCase()
    .split('')
    .filter((char) => /^[a-z]+$/.test(char));

  for (let i = 0; i < letters.length / 2; i++) {
    const left = i;
    const right = letters.length - i - 1;

    if (letters[left] !== letters[right]) {
      return 0;
    }
  }
  return 1;
}

const code = 'A1b2B!a';

console.log(isAlphabeticPalindrome(code));
