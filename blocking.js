const crypto = require('crypto');





var a = 100;
var b = 200;

// pbkdf2 - Password Base Key Deravative Function
//Synchronous function - will block the main thread- Don't use this
const key = crypto.pbkdf2Sync('password', 'salt', 5000000, 64, 'sha512');
console.log('Password hashed', key);


//Async function
crypto.pbkdf2('password', 'salt', 50000000, 64, 'sha512', (err, key) => {
    console.log('Password hashed',key);
});




function multiply(a, b) {
   const result = a * b;
   return result;
}

var c = multiply(a, b);
console.log(c);