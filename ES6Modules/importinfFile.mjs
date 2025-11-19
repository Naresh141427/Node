// default exports
// import divisionFunc from "./exportingFile.mjs"
// console.log(divisionFunc(10, 2));

// named imports

import { greet, count } from "./exportingFile.mjs"

// console.log(greet());
// count += 1
// console.log(count);
// count += 1
// console.log(count);

// When you use import { count } from "./exportingFile.mjs",
// the count variable in the importing file is an immutable reference (like a const).
// You can read its current value, but you cannot use assignment operators (=, +=, ++, etc.)
// to change that binding. 
// The error you see is a safety feature of ES Modules to prevent unpredictable side effects 
// across different parts of your application. 

console.log(greet());
console.log(count);