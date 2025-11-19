// default export

// const multiplication = (num1, num2) => num1 * num2
// module.exports = multiplication

// named exports
const greet = function () {
    return "Hello, Naresh Anupu"
}

let count = 0;
module.exports = { greet, count }