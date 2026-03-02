// Merge and Sort Intervals
// Given an array of intervals [startTime, endTime], merge all overlapping intervals and return a sorted array of non-overlapping intervals.

// Example

// Input

// intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]
// Output

// [[1, 6], [8, 10], [15, 18]]
// Explanation

// - Step 1: Sort intervals by start time (already sorted).
// - Step 2: Initialize merged list with first interval [1,3].
// - Step 3: Compare [2,6] with last merged [1,3]. They overlap (2 ≤ 3), so merge into [1,6]. Step 4: Compare [8,10] with last merged [1,6]. No overlap (8 > 6), append [8,10].
// - Step 5: Compare [15,18] with last merged [8,10]. No overlap (15 > 10), append [15,18].

// Result: [[1,6],[8,10],[15,18]].
// Input Format

// The first line contains an integer denoting the number of intervals.
// The second line contains an integer denoting the length of individual interval array.
// Each of the next N lines contains two space-separated integers startTime and endTime
// Intervals may be provided in any order; duplicates and fully contained intervals are allowed.
// Example

// 4
// 2
// 1 3
// 2 6
// 8 10
// 15 18
// here, 4 is the number of intervals, 2 is the length of individual interval array, followed by the intervals.

// Constraints

// 0 <= intervals.length <= 100000
// intervals[i].length == 2 for all 0 <= i < intervals.length
// 0 <= intervals[i][0] < intervals[i][1] <= 10^9 for all 0 <= i < intervals.length
// Output Format

// Return a 2D array of two space-separated integers start and end, representing the merged intervals sorted by increasing start time.
// Sample Input 0

// 0
// 0
// Sample Input 1

// 1
// 2
// 5 10
// Sample Output 1

// 5 10

// [v1] 원본 - sort() + forEach + index 분기
// function mergeHighDefinitionIntervals(intervals) {
//   const solution = [];
//   intervals.sort((a, b) => a[0] - b[0]);
//   intervals.forEach((interval, index) => {
//     if (index === 0) {
//       solution.push(interval);
//     } else {
//       const lastInterval = solution[solution.length - 1];
//       const currentInterval = interval;
//       if (lastInterval[1] >= currentInterval[0]) {
//         solution[solution.length - 1][1] = Math.max(
//           currentInterval[1],
//           lastInterval[1],
//         );
//       } else {
//         solution.push(interval);
//       }
//     }
//   });

//   return solution;
// }

// [v2] 이전 버전 - toSorted() + forEach + 중간 변수
// function mergeHighDefinitionIntervals(intervals) {
//   const result = [];
//   const sortedIntervals = intervals.toSorted((a, b) => a[0] - b[0]);

//   sortedIntervals.forEach((interval, index) => {
//     if (index === 0) {
//       result.push(interval);
//       return;
//     }
//     const resultIndex = result.length - 1;
//     const lastInterval = result[resultIndex];
//     const currentInterval = interval;
//     const lastIntervalLastNumber = lastInterval[1];
//     const currentFirstNumber = currentInterval[0];

//     if (lastIntervalLastNumber >= currentFirstNumber) {
//       result[resultIndex][1] = Math.max(currentInterval[1], lastInterval[1]);
//     } else {
//       result.push(interval);
//     }
//   });

//   return result;
// }

// const intervals = [
//   [2, 5],
//   [1, 10],
// ];

// console.log(mergeHighDefinitionIntervals(intervals)); // [ [1,10] ]

const intervals = [
  [8, 10],
  [1, 3],
  [2, 6],
  [15, 18],
];

// [v3] 최적화 - toSorted() + for문 + 참조 직접 뮤테이션
function mergeHighDefinitionIntervals(intervals) {
  const sortedIntervals = intervals.toSorted((a, b) => a[0] - b[0]);
  const result = [sortedIntervals[0]];

  for (let i = 1; i < sortedIntervals.length; i++) {
    const last = result[result.length - 1];
    const current = sortedIntervals[i];

    if (last[1] >= current[0]) {
      last[1] = Math.max(last[1], current[1]);
    } else {
      result.push(current);
    }
  }

  return result;
}

console.log(mergeHighDefinitionIntervals(intervals)); // [ [ 1, 6 ], [ 8, 10 ], [ 15, 18 ] ]
