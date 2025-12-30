const fs = require("fs");
const dns = require("dns");

function info(text) {
  console.log(text, performance.now().toFixed(2));
}

console.log("Program start");

//Timeouts
setTimeout(() => info("Timeout 1"), 0);

setTimeout(() => {
  process.nextTick(() => info("Next tick 2"));
  info("Timeout 2");
}, 100);

//Intervals
let intervalCount = 1;
const intervalId = setInterval(() => {
  info(`Interval ${(intervalCount += 1)}`);
  if (intervalCount === 2) {
    clearInterval(intervalId);
  }
}, 50);

//Close events
fs.writeFile("./test.txt", "Hello Node.js", () => info("File written"));

//Promises
Promise.resolve().then(() => info("Promise 1"));

//Next tick
process.nextTick(() => info("Next tick 1"));

//SetImmediate (Check)
setImmediate(() => info("Immediate 1"));
//Inpurt/Output events
dns.lookup("google.com", (err, address, family) => {
  address, info("DNS 1 google.com");
  Promise.resolve().then(() => info("Promise 2"));
  process.nextTick(() => info("Next tick 3"));
});

console.log("Program end");
