const fs = require("fs")

fs.mkdir("myFolder", (err) => {
    if (err) {
        console.error(err.message)
        return
    }
    console.log("Folder Created")
})

// creatin nested folder

fs.mkdir("mainFolder/folder/subFloder", { recursive: true }, err => {
    if (err) {
        console.log(err.message)
        return
    }
    console.log("files created")
})