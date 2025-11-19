// defautl import

// const multy = require("./exportingFIle.js")
// // console.log(multy);
// console.log(multy(34, 89))


// named imports

const counter = require("./exportingFIle")

console.log(counter.greet())
counter.count++
console.log(counter.count);
counter.count++
console.log(counter.count);

const counter1 = require("./exportingFIle")
counter1.count++
console.log(counter1.count); // node caches required modules, meaning the file runs only once - further require() calls use the cacthed version
