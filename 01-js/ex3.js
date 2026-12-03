// setTimeout(() => {
//      console.log("First");

//      setTimeout(() => {
//           console.log("Second");

//           setTimeout(() => {
//                console.log("Third");
//           }, 1000);

//      }, 1000);

// }, 1000);


const timeout = (milSeconds) => {
     return new Promise((resolve) => setTimeout(resolve, milSeconds));
}
const run = async () => {
     console.log("waiting...");
     await timeout(1000);
     console.log("first");     
     await timeout(1000);
     console.log("second");     
     await timeout(1000);
     console.log("third");     
}
run();