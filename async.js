const fs = require('fs');
const https = require('https');


console.log("Hello World");

var a = 100;
var b = 200;

https.get('https://jsonplaceholder.typicode.com/users', (res) => {
    console.log("Response received");
});

setTimeout(() => {
    console.log("Timeout");
}, 5000);

//Synchronous function and block Main thread

// const fileData = fs.readFileSync('./sample.txt', 'utf-8');
// console.log(fileData);


//Async function
fs.readFile('./sample.txt', 'utf-8', (err, data) => {
    console.log(data);
});



function multiply(a, b) {
   const result = a * b;
   return result;
}

var c = multiply(a, b);
console.log(c);