// Count Elements Greater Than Previous Average

// Count Elements Greater Than Previous Average
// Given an array of positive integers, return the number of elements that are strictly greater than the average of all previous elements. Skip the first element.

// Example

// Input

// responseTimes = [100, 200, 150,300]
// Output

// 2
// Explanation

// - Day 0: 100 (no previous days, skip)
// - Day 1: 200 > average(100) = 100 → count = 1
// - Day 2: 150 vs average(100, 200) = 150 → not greater → count = 1
// - Day 3: 300 > average(100, 200, 150) = 150 → count = 2 Return 2.
// Input Format

// The first line contains an integer n (0 ≤ n ≤ 1000), the number of days.
// If n > 0, the next n lines contains an integer representing responseTimes[i].
// If n = 0, the second line is omitted or empty.
// Example

// 4
// 100
// 200
// 150
// 300
// here 4 is the length of array, followed by the elements of array on each line.

// Constraints

// 0 <= responseTimes.length <= 1000
// 1 <= responseTimes[i] <= 10^9 for 0 <= i < responseTimes.length
// Output Format

// A single integer depicting the count of days.
// Sample Input 0

// 0
// Sample Output 0

// 0
// Sample Input 1

// 1
// 100
// Sample Output 1

// 0

'use strict';
/*
 * Complete the 'countResponseTimeRegressions' function below.
 *
 * The function is expected to return an INTEGER.
 * The function accepts INTEGER_ARRAY responseTimes as parameter.
 */

// [v1] reduce로 풀기
// function countResponseTimeRegressions(responseTimes) {
//   let count = 0;

//   if (responseTimes.length === 0) {
//     return count;
//   }

//   responseTimes.reduce((prev, cur, length) => {
//     if (length === 0) {
//       return cur;
//     }

//     const average = prev / length;

//     if (cur > average) {
//       count += 1;
//     }

//     return prev + cur;
//   }, 0);

//   return count;
// }

// [v2] forEach로 풀기 - index 분기 포함
// function countResponseTimeRegressions(responseTimes) {
//   let count = 0;
//   let prevSum = 0;

//   responseTimes.forEach((number, index) => {
//     if (index === 0) {
//       prevSum += number;
//       return;
//     }

//     if (number > prevSum / index) {
//       count++;
//     }
//     prevSum += number;
//   });

//   return count;
// }

// countResponseTimeRegressions([100, 200, 150, 300]);

// [v3] 최적화 - for문, i=1 시작
function countResponseTimeRegressions(responseTimes) {
  let count = 0;
  let prevSum = responseTimes[0] ?? 0;

  for (let i = 1; i < responseTimes.length; i++) {
    if (responseTimes[i] > prevSum / i) {
      count++;
    }
    prevSum += responseTimes[i];
  }

  return count;
}

console.log(countResponseTimeRegressions([100, 200, 150, 300]));
