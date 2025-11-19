
const fs = require("fs")

// 1.create/writing file 

try {
    fs.writeFile("asyncText.txt", "successfully written or created a file using `fs` module", (error) => {
        if (error) throw error
        console.log("file creation is successfull");
    })
} catch (error) {
    console.error(error.message)
}

