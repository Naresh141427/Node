const http = require("http")
const fs = require("fs")
const path = require("path")

// const server = http.createServer((req, res) => {
//     res.writeHead(200, { "Content-Type": "text/html" })
//     res.write(
//         `
//             <h1>welcome to the nodes.js</h1>
//             <p>this is the html file sent a response to the client</p>
//         `
//     )
//     res.end()
// })

// server.listen(5000, () => {
//     console.log("Server started runninb at http://localhost:5000");
// })

/////////////////////////////////////////////////////////////////////////////////////////////////////////////
// modern way

// const server = http.createServer((req, res) => {
//     const filePath = path.join(__dirname, "../pages", "index.html")
//     console.log(filePath);

//     fs.readFile(filePath, (err, data) => {
//         res.writeHead(200, { "Content-Type": "text/html" })

//         if (err) {
//             res.write(`<h1>Error Loading Page</h1>`)
//         }
//         else {
//             res.write(data)
//         }
//         res.end()
//     })

// })


const server = http.createServer((req, res) => {

    // Logic 1: Handle the specific API request for user data
    if (req.url === "/user/naresh") {
        const userData = {
            name: "naresh",
            age: 27,
            language: "Telugu"
        };

        // Important: Set content type to JSON
        res.writeHead(200, { "Content-Type": "application/json" });
        // Send the data converted to a string
        res.end(JSON.stringify(userData));
        return; // Stop function here so we don't load the HTML below
    }

    // Logic 2: Serve the HTML file for all other requests
    const pagePath = path.join(__dirname, "../pages", "index.html");

    fs.readFile(pagePath, "utf8", (err, data) => {
        if (err) {
            res.writeHead(404, { "Content-Type": "text/html" });
            res.end(`<h1>HTML page not found. Check your path!</h1>`);
        } else {
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(data);
        }
    });
});

server.listen(5000, () => {
    console.log("Server started running at http://localhost:5000");
});