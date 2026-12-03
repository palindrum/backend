export const mean = (array) => {
     return array.reduce((acc, curr) => acc + curr, 0) / array.length;
}
export const median = (array) => {
     const sorted = [...array].sort((a, b) => a - b);
     return sorted[Math.floor(sorted.length/ 2)];
}
export const max = (array) => {
     return Math.max(...array);
}