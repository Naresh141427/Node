const fs = require("fs")

fs.readdir("../folderOperation", (err, files) => {
    if (err) {
        console.error(err.message)
        return
    }
    console.log("files and folder: ", files)
})