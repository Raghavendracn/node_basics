


console.log("Hello World");

var a = 100;
var b = 200;


// this callback will only be pushed to call stack in v8 engine when the call stack is empty
setTimeout(() => {
    console.log("call me ASAP");
}, 0);// there is a trust issues with setTimeout




function multiply(a, b) {
   const result = a * b;
   return result;
}

var c = multiply(a, b);
console.log(c);