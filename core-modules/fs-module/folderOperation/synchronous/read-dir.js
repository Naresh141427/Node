const fs = require("fs")

try {
    const items = fs.readdirSync("./")
    console.log("files and folders: ", items)
} catch (err) {
    console.error(err.message)
}