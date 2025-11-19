const fs = require("fs")

try {
    fs.renameSync("myFolder", "newFolder")
    console.log("folder name renamed")
} catch (err) {
    console.error(err.message)
}