const http = require('http');
const url = require('url');

// server
http.createServer((req, res) => {

    console.log(req.url);

    const urlOb = url.parse(req.url, true);
    console.log(urlOb);

    console.log(urlOb.query.keywords);
}).listen(8082);