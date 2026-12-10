const url = require('url');
const http = require('http');
const fs = require('fs');

http.createServer((req, res) => {
    //request
    //index
    //about
    //services

    const path = req.url;
    if(path == '/about'){
        console.log("about page");
    }
    else if(path == '/'){
        console.log("Home page");
    }
    else if(path == '/services'){
        console.log("services page");
    }
}).listen(8082);