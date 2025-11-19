const fs = require("fs")

fs.unlink("asynchronous.txt", (err) => {
    if (err) {
        console.error(err.message)
        return
    }
    console.log("file removed Successfully");

})