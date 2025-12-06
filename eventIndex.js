// const logEvents = require("./logEvents");
const http = require('http')
const fs = require('fs')
const fsPromises = require('fs').promises
const path = require('path')

const EventEmitters = require("events");
class Emmiters extends EventEmitters {
}
const event = new Emmiters();
console.log("first");
const PORT = process.env.PORT || 3500
const server = http.createServer((req, res) => {
    console.log(res.url, req.method)
    let path;
    if(req.url === '/' | req.url === 'index.js') {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html');
        path = path.join(__dirname, 'views', 'index.html')
        fs.readFile(path, 'utf8', (error, data)=> {
            res.end(data)
        })
    }
})

server.listen(PORT, () => 
console.log(`Server is running on Port ${PORT}`
)
)
