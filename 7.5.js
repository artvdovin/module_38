function sorter(arr) {
  return arr.sort((a, b) => a - b);
}

const array = [7, 2, 3, 2, 4, 1, 5, 3];

const uniqueArray = Array.from(new Set (array))

console.log (uniqueArray)

const result = sorter(uniqueArray);
console.log(result)