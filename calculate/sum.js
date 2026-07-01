//Modules protect their variables and functions from leaking

console.log("This is sum.js file");

// export var x = "Raghavendra";
// export function calculateSum(a,b){
//     const sum = a + b;
//     console.log(sum);
// }
 var x = "Raghavendra";
  function calculateSum(a,b){
    const sum = a + b;
    console.log(sum);
}
//single function export straight forward
// module.exports = calculateSum;


//multiple exports 
// module.exports = {
//     x:x,
//     calculateSum:calculateSum,
// };

// the above one is simillar to below one

module.exports = {
    x,
    calculateSum,
};