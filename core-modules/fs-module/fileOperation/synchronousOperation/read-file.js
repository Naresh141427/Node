const fs = require("fs")

try {
    const data = fs.readFileSync("sync.txt", "utf-8")
    console.log("filedata: ", data);

} catch (err) {
    console.error(err.message)
}