const fs = require("fs")

try {
    fs.mkdirSync("myFolder")
    console.log("folder created")
} catch (err) {
    console.error(err.message)
}



try {
    fs.mkdirSync("folder/subFolder", { recursive: true })
    console.log("folder created")
} catch (err) {
    console.error(err.message)
}