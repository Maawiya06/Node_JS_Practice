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

        res.writeHead(200, {
            'content-type':'text/html',
        });

        const fileContent = fs.readFileSync('./views/about.html');
        res.write(fileContent);
        res.end;
    }

    else if(path == '/'){
        console.log("Home page");

        res.writeHead(200, {
            'content-type':'text/html',
        });

        const fileContent = fs.readFileSync('./views/home.html');
        res.write(fileContent);
        res.end;
    }

    else if(path == '/services'){
        console.log("services page");

        res.writeHead(200, {
            'content-type':'text/html',
        });

        const fileContent = fs.readFileSync('./views/services.html');
        res.write(fileContent);
        res.end;
    }
}).listen(8082);