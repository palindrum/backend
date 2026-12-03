import { mean, median, max } from "./stats.js";
import { testingFetch } from "./async-fetch.js";

const data = [68, 34, 81, 49, 75, 37, 62, 80, 36, 51];

// console.log(mean(data));
// console.log(median(data));
// console.log(max(data));

console.log("before calling output");
const outputData = testingFetch();
console.log("output: ", outputData);
outputData.then((resolve, reject) => {
     // console.log("resolved output: ", resolve);
     console.log("resolved json: ", resolve);
});
console.log("type of output: ", typeof(outputData));
