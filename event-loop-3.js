const fs = require('fs');

setImmediate(() => {
    console.log("set Immediate");
});

setTimeout(() => {
    console.log("Timer Expired");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

fs.readFile("sample.txt", "utf8", () => {
    setTimeout(() => {
        console.log("File read callback");
    }, 0);

    process.nextTick(() => {
        console.log("2nd Next tick");
    });
    setImmediate(() => {
        console.log("2nd setImmediate");
    });

    console.log("File reading CB");
});



process.nextTick(() => {
    console.log("Next tick");
});



console.log("Last line of the code");
