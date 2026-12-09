// readFile
// writeFile
// appendFile
// deleteFile

const fs = require('fs');
// work asyncronous -> Return all data without break
fs.readFile('./abc.txt', (error, data) =>{
    if(error){
        console.log("error");
        console.log(error);
    }
    else{
        console.log(data.toString());
    }
});
console.log("Terminated");
