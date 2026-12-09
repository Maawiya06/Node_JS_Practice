// readFile
// writeFile
// appendFile
// deleteFile

const fs = require('fs');
// work asyncronous -> Return all data without break
// fs.readFile('./abc.txt', (error, data) =>{
//     if(error){
//         console.log("error");
//         console.log(error);
//     }
//     else{
//         console.log(data.toString());
//     }
// });
// console.log("Terminated");


// Write file
// let content = "Wow this is dynamic content";
// fs.writeFile('new_file.txt', content, (err) => {
//     if(err){
//         console.log(err);
//     }
//     else{
//         console.log("saved");
//     }
// });


// appendFile
// fs.appendFile("./abc.txt", " New Content", (err) => {
//     if(err){
//         console.log(err);
//     }
//     else{
//         console.log("saved");
//     }
// });

// deleteFile
fs.unlink("./abc.txt", (err) => {
    if(err){
        console.log(err);
    }
    else{
        console.log("File dlt");
    }
});