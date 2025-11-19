const fs = require("fs")



// if we are not sure abou the file
const filePath = "random.txt"
if (fs.existsSync(filePath)) {
    fs.appendFile(filePath, "\nnew data written to the file", "utf8", (err) => {
        if (err) {
            console.error(err.message)
            return
        }
        console.log("new data written to the file");
    })
} else {
    console.log("File Does'not exist")
}


// if we sure about the file
fs.appendFile("asynchronous.txt", "\nnew line added to the existing file", (err) => {
    if (err) {
        console.error(err.message)
        return
    }
    console.log("succesfully added new line")
})