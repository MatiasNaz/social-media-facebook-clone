// function mostFrequentNumber(arr) {
//   // 1) create empty object for counts
//   const counts = {};

//   // 2) loop through the array and fill counts
//   for (let num of arr) {
//     // TODO: update counts[num] - If the number appears for the first time, set the count to 1.
//     if (counts[num] === undefined) {
//       counts[num] = 1;
//       // If the number appears more than once, increase the count.
//     } else if (counts[num] > 1) {
//       counts[num]++;
//     }
//   }

//   // 3) track which number has the highest count
//   let maxCount = 0;
//   let maxNumber = null;

//   // 4) loop through counts object to find the max
//   for (let key in counts) {
//     const count = counts[key];
//     // TODO: compare and update maxCount / maxNumber
//   }

//   // 5) return the most frequent number
//   return maxNumber;
// }
