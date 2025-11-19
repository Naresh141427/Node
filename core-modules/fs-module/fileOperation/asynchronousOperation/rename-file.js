const fs = require("fs")



fs.rename("asyncText.txt", "asynchronous.txt", (error) => {
    if (error) {
        console.error(error.message)
        return
    }
    console.log("file renamed successfull");
})
