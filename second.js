// http server
const http = require("http");

const server = http.createServer((req, resp) =>{
    // request process = req;
    // for writing response = resp;
    resp.writeHead(200, {"content-type" : "text/html"});
    resp.write("<h1>wow this is response from first server</h1>");
    resp.write("<h2> This is testing </h2>");
    resp.write("<button>click me</button>")
    resp.end("done bro");
});

server.listen(9898);