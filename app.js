 //require("./xyz.js");//one module into another module

// const obj = require("./sum.js");
// const {calculateSum} = require("./calculate/sum");//destructuring assignment
// const {calculateMultiply} = require("./calculate/multiply");
const data = require("./data.json");//json file import
const {calculateSum, calculateMultiply} = require("./calculate");//destructuring assignment with aliasing
// import {x, calculateSum} from "./sum.js";//es6 module import

var name = "Namaste Node JS";

var a = 10;

var b = 200;
x =20;
// obj.calculateSum(a,b);// onfly function export
calculateSum(a,b);//multiple export
calculateMultiply(a,b);//multiple export
// console.log(name);

// console.log(a + b);
// console.log(globalThis===global);
// console.log(this);

console.log(x);
console.log(data);