const fs = require("fs")



// DEPRICATED
//works onlyfor empty folders
// fs.rmdir("mainFolder", err => {
//     if (err) {
//         console.error(err.message)
//         return
//     }
//     console.log("folder removed")
// })

//for non-empty folders
// fs.rmdir("mainFolder", { recursive: true, force: true }, (err) => {
//     if (err) {
//         console.error(err.message)
//    return
//     }
//     console.log("folders removed")
// })

//////////////////////////////////////////////////////////////////

// NEW VESRION

// empty folders
fs.rm("folder", err => {
    if (err) {
        console.error(err.message)
        return
    }
    console.log("folder removed")
})

// for non-empty folder
fs.rm("mainFolder", { recursive: true, force: true }, err => {
    if (err) {
        console.error(err.message)
        return
    }
    console.log("folder removed")
})