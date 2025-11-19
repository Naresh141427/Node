const fs = require("fs")

fs.rename("myFolder", "folder", err => {
    if (err) {
        console.error(err.message)
        return
    }
    console.log("folder renamed")
})