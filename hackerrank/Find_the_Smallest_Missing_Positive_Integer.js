// Find the Smallest Missing Positive Integer
// Given an unsorted array of integers, find the smallest positive integer not present in the array in O(n) time and O(1) extra space.

// Example

// Input

// orderNumbers = [3, 4, -1, 1]
// Output

// 2
// Explanation

// We want the smallest positive missing integer.

// Start with [3, 4, -1, 1]
// - i=0: value 3 ⇒ swap with index 2 ⇒ [-1, 4, 3, 1]
// - i=0: value -1 is out of range ⇒ move on
// - i=1: value 4 ⇒ swap with index 3 ⇒ [-1, 1, 3, 4]
// - i=1: value 1 ⇒ swap with index 0 ⇒ [1, -1, 3, 4]
// - now 1 at index 0, 3 at 2, 4 at 3; -1 remains at index 1

// Scan from index 0:
// index 0 has 1 (correct), index 1 has -1 (not 2) ⇒ missing positive is 2
// Input Format

// An integer n on the first line, where 0 ≤ n ≤ 1000.
// The next n lines contains an integer representing orderNumbers[i].
// Example

// 4
// 3
// 4
// -1
// 1
// here 4 is the length of array, followed by the elements of array on each line.

// Constraints

// 0 <= orderNumbers.length <= 1000
// -10^9 <= orderNumbers[i] <= 10^9 for all 0 <= i < orderNumbers.length
// Duplicates are allowed in orderNumbers
// Negative numbers and zero are allowed in orderNumbers
// Output Format

// A single integer denoting the smallest positive order number (≥1) that does not appear in the input array.
// Sample Input 0

// 0
// Sample Output 0

// 1
// Sample Input 1

// 1
// 1
// Sample Output 1

// 2

// function findSmallestMissingPositive(orderNumbers) {
//   // 핵심은 자리바꾸기
//   // 1. 숫자를 해당 숫자의 인덱스에 넣는다.
//   // 2. 숫자가 해당 숫자의 인덱스에 있지 않으면 자리를 바꾼다.
//   // 3. 숫자가 해당 숫자의 인덱스에 있으면 다음 숫자로 넘어간다.
//   for (let i = 0; i < orderNumbers.length; i++) {
//     while (
//       orderNumbers[i] > 0 &&
//       orderNumbers[i] <= orderNumbers.length &&
//       orderNumbers[orderNumbers[i] - 1] !== orderNumbers[i]
//     ) {
//       const targetIndex = orderNumbers[i] - 1;

//       [orderNumbers[i], orderNumbers[targetIndex]] = [
//         orderNumbers[targetIndex],
//         orderNumbers[i],
//       ];
//     }
//   }

//   for (let i = 0; i < orderNumbers.length; i++) {
//     if (orderNumbers[i] !== i + 1) {
//       return i + 1;
//     }
//   }

//   return orderNumbers.length + 1;
// }

// 복습

// 자리를 바꿔줘야 함 근데 원본 배열을 건드려서 메모리 소모를 하지 않아야해
// 자리는 어떤 기준으로 바뀌냐? [3,1,4,-2]; 이런식이면
// 인덱스가 0인애는 1 ->  1인애는 2 -> 3은 없어 그래서 -2가 그리소 4는 마지막 index 3
// 이런식으로 하나씩 들어갈거고
// 결국 -2가 있는 자리에 올 숫자를 반환해줘야 하고
// 그게 아니라 전부 순서대로 있다면 [1,2,3,4] -> 다음 숫자인 5를 반환해야함
function findSmallestMissingPositive(numbers) {
  for (let i = 0; i < numbers.length; i++) {
    // 숫자와 인덱스 +1이면 올바르니까 반복문 꺼야함
    // 1보다 작으면 거짓이기에 자리 안바꿈
    // 마지막하나는 length보다 같거나 작아야함
    while (
      numbers[i] > 0 &&
      numbers[i] <= numbers.length &&
      numbers[numbers[i] - 1] !== numbers[i] // 중복값이기 방지용으로
    ) {
      // 이제 여기서 자리를 바꿔주는데, 새로 할당하면 바뀌는게 사라지기 때문에 말 그대로 자리바꿈 해야함
      // 어떤 인덱스를 바꿔야하냐 하면 number[i] 가 index보다 1크기 때문에 -1 해주기
      const targetIndex = numbers[i] - 1;

      [numbers[i], numbers[targetIndex]] = [numbers[targetIndex], numbers[i]];
    }
  }

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] !== i + 1) {
      return i + 1;
    }
  }

  return numbers.length + 1;
}

// const orderNumbers = [3, 4, -1, 1];
const orderNumbers = [1, 1];

console.log(findSmallestMissingPositive(orderNumbers));
