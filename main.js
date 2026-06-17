const console = require('node:console');
const { log } = require('node:console');
const path = require('node:path');

function Question1(){
    console.log({__dirname} ,{__filename} );
    
}
Question1();
console.log("----------------------------------");


function Question2(filePath){
    console.log(path.basename(filePath));
}

Question2('/user/files/log.txt')
console.log("------------------------------------------------");


function Question3(obj){
    console.log(path.format(obj));
}
console.log("--------------Q3------------------");
Question3({dir: "/folder", name: "app", ext: ".js"});


function Question4(filepath){
    console.log(path.extname(filepath));
}
console.log('--------------------Q4--------------------');
Question4("/docs/readme.md");

function Question5(filePath){
    console.log(path.parse(filePath));
}
console.log("-------------------5------------------");
Question5("/home/app/main.js");


function Question6(filepath){
    console.log(path.isAbsolute(filepath));
}
console.log("-------------------6--------------------------");
Question6("/home/user/file.txt");
Question6("./file.txt");


function Question7(...components){
    console.log(path.join(...components));
}
console.log("-------------------7---------------------------");
Question7("src", "components" , "App.js");