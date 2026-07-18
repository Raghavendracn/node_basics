const fs = require('fs');
const a = 100;

setImmediate(() => {
    console.log("Immediate callback");
});

Promise.resolve().then(() => {
    console.log("Promise callback");
});

fs.readFile("sample.txt", "utf8", () => {
    console.log("File read callback");
});

setTimeout(() => {
    console.log("Timeout callback");
}, 0);

process.nextTick(() => {
    console.log("Next tick callback");
});

function printA() {
    console.log("Print A");
}

printA();

console.log("Last line of the code");
