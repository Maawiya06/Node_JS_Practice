const http = require('http');
const url = require('url');

// server
http.createServer((req, res) => {

    console.log(req.url);
    const urlOb = url.parse(req.url);
    console.log(urlOb);
}).listen(8082);