export async function testingFetch() {
     console.log("1 function start");
     try {
          console.log("2 inside try ");
          const res = await fetch('https://jsonplaceholder.typicode.com/todos/1');
          console.log("3 after response await fetch ");
          if (!res.ok) {
               console.log("4 inside response okay?? ");
               throw new Error(`HTTP Error! Status: ${res.status}`);
          }
          console.log("5 inside: ", res);
          console.log("6 res status: ", res.status);
          console.log("7 res body: ", res.body);

          const data = await res.json();
          return data;
     } catch (e) {
          console.log("8 inside catch");
          console.error("Fetch failed: " + e);
          console.log("9 after catch error");
     }
     console.log("10 function end");
}