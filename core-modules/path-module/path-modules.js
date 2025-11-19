const { formatters } = require("date-fns")
const path = require("path")

const filePath = path.join("folder", "subFolder", "anotherSubFolder", "node.js")

const absoluteFilePath = path.resolve(filePath)

const fileName = path.basename(absoluteFilePath)

const directoryPath = path.dirname(absoluteFilePath)

const fileExtenstion = path.extname(absoluteFilePath)


const parsedPath = path.parse(absoluteFilePath)

const formattedPath = path.format(parsedPath)

console.log(__dirname)
console.log(__filename);

