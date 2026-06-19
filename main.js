const console = require('node:console');
const { log } = require('node:console');
const path = require('node:path');
const fs = require('node:fs');
const EventEmitter = require("node:events")
const os = require("node:os");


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


function Question8(relativePath){
    console.log(path.resolve(relativePath));
}
console.log("------------------8-------------------");
Question8('./main.js');

function Question9(...paths){
    console.log(path.join(...paths));
}
console.log("--------------------------9-------------------------");
Question9("/folder1" , "/folderInner/file.txt")


function Question10(){   

     const testFile = "test_Q10.txt";
    fs.writeFileSync(testFile,"----test----Q10")

    const testFilePath = path.resolve("./test_Q10.txt")
    fs.unlink(testFilePath, (err) => {
        if (err) throw err;
        console.log("Q10 file deleted ");
        
    })

}

Question10();



function Question11(){
        const testFile = "test_Q11.txt";
    fs.writeFileSync(testFile,"----test----Q11")
    console.log("Q11 file created");
    
}
console.log("--------------Q11-----------------------");
Question11();

// --------------------Q12---------------------------------
const emitter = new EventEmitter();
emitter.on("start" , () => {
    console.log("welcome Event triggered Q12-------");
})

emitter.emit("start");

//-------------------------------Q13------------------------


emitter.on("newLogIn", (name) => {console.log('user logged In: ' , name, "----Q13------");
})
emitter.emit("newLogIn" , "Ahmed");

// -------------------------Q14-------------------------------

function Question14(filePath){
   const content = fs.readFileSync(filePath,"utf8");
   console.log(content);
} 
console.log("------------------Q14------------");
Question14('./test_Q14.txt');

//---------------------Q15-----------------------
function Question15(filePath,data){
    fs.writeFile(filePath,data,(err)=>{
        if (err) throw err;
        console.log("file overwritten succsfully " , " ---------Q15--------");
    })
}
Question15("./async.txt", "Async save");



// //------------------Q16------------------------
// function Question16(filePath){
//    console.log( fs.existsSync(filePath));
// }
// console.log("-------------Q16-------------");
// Question16("./test_Q11.txt");

   
// //-------------------------Q17-----------------------
// function Question17(){
//     console.log(os.arch() , os.platform());
    
// }
// console.log("------------Q17------------");

// Question17();

