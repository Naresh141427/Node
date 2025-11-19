const http = require("http")

const server = http.createServer((req, res) => {
    if (req.url === "/") res.end("Home Page")
    else if (req.url === "/about") res.end("About Page")
    else if (req.url === "/products") res.end("Products page")
    else res.end("Page Not Found")
})

server.listen(3157, () => console.log("Server running on http://localhost:3157"))