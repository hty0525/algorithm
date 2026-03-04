// Check for Non-Identical String Rotation
// Given two strings s1 and s2, return 1 if s2 is a rotation of s1 but not identical to s1, otherwise return 0.

// Example

// Input:

// s1 = abcde
// s2 = cdeab
// Output:

// True
// Explanation:

// - s2 ('cdeab') is a non-trivial rotation of s1 ('abcde').
// - If you rotate 'abcde' left by 2 positions, you get 'cdeab'.
// - Since s2 is not equal to s1 and is a rotation, the output is true.
// Input Format

// The first line contains the string s1, followed by s2 on the next line.
// Constraints

// 1 <= |s1| <= 1000
// 1 <= |s2| <= 1000
// |s1| = |s2|
// s1 & s2 both consists of lowercase English letters ('a'-'z') only
// Output Format

// The function returns a single BOOLEAN value, 1 for True and 0 for False
// Sample Input 0

// a
// a
// Sample Output 0

// 0
// Sample Input 1

// a
// b
// Sample Output 1

// 0

// [문제 해석]
// "회전(Rotation)"이란?
//   문자열의 앞 일부를 잘라서 뒤에 붙이는 것
//   ex) 'abcde'를 2칸 왼쪽으로 회전 → 'cdeab'  (앞의 'ab'를 뒤로 이동)
//   ex) 'abcde'를 1칸 왼쪽으로 회전 → 'bcdea'
//
// 조건 1: s2가 s1의 회전 결과여야 한다
//   → s1을 자기 자신과 이어 붙이면 (s1 + s1) 가능한 모든 회전이 부분 문자열로 포함됨
//   → ex) 'abcde' + 'abcde' = 'abcdeabcde' → 여기서 'cdeab'를 찾을 수 있음 ✅
//
// 조건 2: s2가 s1과 완전히 동일하면 안 된다 (Non-Identical)
//   → 0칸 회전 = 원본과 동일 → 이 경우는 제외
//   → ex) s1 = 'a', s2 = 'a' → 회전이지만 동일하므로 0 반환
//
// 핵심 트릭: s1 + s1은 모든 방향, 모든 칸수의 회전을 다 포함하는 슈퍼셋
//   → 왼쪽으로 2칸: 'cdeab' ✅  오른쪽으로 2칸: 'deabc' ✅  왼쪽으로 4칸: 'eabcd' ✅
//   → 방향 구분 없이 includes() 하나로 해결 가능
//
// 결론: (s1 + s1)에 s2가 포함되어 있고, s1 !== s2 이면 1 반환

function isNonTrivialRotation(s1, s2) {
  if (s1.length !== s2.length) return 0;
  if (s1 === s2) return 0;

  return (s1 + s1).includes(s2) ? 1 : 0;
}

const s1 = 'abcde';
const s2 = 'cdeab';

console.log(isNonTrivialRotation(s1, s2));
