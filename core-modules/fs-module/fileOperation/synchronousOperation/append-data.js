const fs = require("fs")

const file = "random.txt"
const newData = "\nnew data added to the file"

// not sure about file
try {
    if (fs.existsSync()) {
        fs.appendFileSync(file, newData)
        console.log("new data added successfullly")
    } else {
        throw new Error(`no such file '${file}' exist`)
    }
} catch (err) {
    console.error(err.message)
}

// sure about file
try {

    fs.appendFileSync("sync.txt", newData)
    console.log("new data added successfullly")

} catch (err) {
    console.error(err.message)
}

