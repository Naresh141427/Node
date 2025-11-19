const fs = require("fs")


// only for empty folders
try {
    fs.rmdirSync("newFolder")
    console.log("folder removed")
} catch (err) {
    console.error(err.message)
}

// for non-empty folders
try {
    fs.rmdirSync("folder", { recursive: true, force: true })
    console.log("folder removed")
} catch (err) {
    console.error(err.message)
}