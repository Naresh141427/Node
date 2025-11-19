const fs = require("fs")

fs.readFile("asynchronous.txt", "utf8", (err, data) => {
    if (err) {
        console.error(err.message)
        return
    }
    console.log("filedata", data)
})

