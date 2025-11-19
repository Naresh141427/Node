const http = require("http")

const server = http.createServer((req, res) => {
    const userData = {
        name: "naresh",
        age: 27,
        langugae: "Telugu"
    }

    res.writeHead(200, { "Content-type": "application/json" })
    res.end(JSON.stringify(userData))
})

server.listen(5001, () => {
    console.log("Server Started running at http://localhost:5001");
})