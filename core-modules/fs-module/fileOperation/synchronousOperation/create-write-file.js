const fs = require("fs")

try {
    fs.writeFileSync("synchronous.txt", "file created successfully")
    console.log("file created or written");
} catch (err) {
    console.error(err.message)
}