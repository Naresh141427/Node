const fs = require("fs")

try {
    fs.unlinkSync("sync.txt")
    console.log("file removed")
} catch (err) {
    console.error(err.message)
}