const fs = require("fs")



try {
    fs.renameSync("synchronous.txt", "sync.txt")
    console.log("file renames successfully");
} catch (err) {
    console.error(err.message)
}