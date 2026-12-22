// CommonJS Modules.....
// Extension -> .cjs --> CommonJS module export & require..

// FS(File system module)..
// Use by 3 methods..
// Synchronously/CallBack based asynchronous/Promise based asynchronous..

// We have to firstly load and import the module..
// Method to load it..

// const fs = require("fs") // It is called..CommonJS method to load module in a file..

// 1. Synchronously..

// Synchronous way to create file and and add in it..data will only 
// a string or instance of buffer..
// It requires two argument..
// 1st argument is file name(hello.txt) and 2nd is Data which it contain(Hii, I am Satyam.)..
// We can update the data also.. 
// We normally don't use sync..

// fs.writeFileSync("hello.txt", "Hii, I am Satyam.")



// 2. Asynchronously(CallBack Based)..
// 3rd argument is callback function..which contain a error argument

// fs.writeFile("hello.txt", "This is callback-based asynchronous method", (err)=>{
//     if(err){
//         console.log("Error aa gya");
//     }
//     console.log("Data write to gya") // if there is no error..
// });



// 2. Asynchronously(Promised Based)..
// We use this..code redability is more in it....


const fs = require("fs/promises"); // Only for promise based..and in this we get both sync and async based callback..

// async function writeFile(data) {
//     try {
//         await fs.writeFile(
//             "hello.txt",
//             "This is promise-based asynchronous method"
//         );

//         console.log("Data write ho gya");
//     } catch (error) {
//         console.log(error);
//     }
// }

// writeFile();
// console.log("2");


// IIFE..(Immediately invoked function expression)..

// (async function writeFile(data) {
//     try {
//         await fs.writeFile(
//             "hello.txt",
//             "This is promise-based asynchronous method"
//         );

//         console.log("Data write ho gya");
//     } catch (error) {
//         console.log(error);
//     }
// })() // call this function..and it can use only once..
// writeFile(); // not call by this..



// Read file....

// async function readFile(params){
//     try{
//         const data = await fs.readFile("hello.txt")
//         console.log(data); // We get a raw data/buffer data (in bytes),which is not readable
//     }catch(error){
//         console.log(error)
//     }
// }
// readFile();


// to get the real data..

// async function readFile(params){
//     try{
//         const data = await fs.readFile("hello.txt","utf8") // we pass an encoding argument..mostly..utf8 encoding(Unicode Transformation Format)....
//         console.log(data);
//     }catch(error){
//         console.log(error)
//     }
// }
// readFile();



// Write JSON data..

// let student={
//     name:"Satyam",
//     age:19,
//     gender:"male",
// };
// async function writeJSON (){
//     try{
//         await fs.writeFile("student.json",JSON.stringify(student,null,2));  // stringify..to convert object/array into string..we use becoz it accept string argument..
//     }catch(error){
//         console.log(error.message);
//     }
// }
// writeJSON();


// Read JSON..

// let student = {
//     name: "Satyam",
//     age: 19,
//     gender: "male"
// };
// async function readJSON() {
//     try {
//         const data = await fs.readFile("student.json", "utf-8");
//         console.log(JSON.parse(data)); // JSON.parse to convert string into object..
//     } catch (error) {
//         console.log(error.message);
//     }
// }
// readJSON();


// Update/append in any file or JSON File..

// let student={
//     name:"Shivam",
//     age:16,
//     gender:"male",
// };
// async function append (){
//     try{
//         await fs.appendFile("student.json", "\n" + JSON.stringify(student,null,2));  
//     }catch(error){
//         console.log(error.message);
//     }
// }
// append();

// in file..

// async function append (){
//     try{
//         await fs.appendFile("hello.txt", "\nHello ji\n");  
//     }catch(error){
//         console.log(error.message);
//     }
// }
// append();



// Delete file..

// async function deleteFile() {
//     try {
//         await fs.unlink("student.json")
//     } catch (error) {
//         console.log(error.message)
//     }
// }
// deleteFile();





// Creating and reading Directories....

// async function createFolder(params) {
//     try {
//         await fs.mkdir("Satyam");
//     } catch (error) {
//         console.log(error.message)
//     }
// }
// createFolder();


// Create recursive directory..

// async function createFolder(params) {
//     try {
//         await fs.mkdir("Media/Photos/2026",{
//             recursive:true
//         });
//     } catch (error) {
//         console.log(error.message)
//     }
// }
// createFolder();

// Creating file in 2026..


// async function createFolder(params) {
//     try {
//         await fs.writeFile("Media/Photos/2026/img.png","Photo");
//     } catch (error) {
//         console.log(error.message)
//     }
// }
// createFolder();

// async function createFolder(params) {
//     try {
//         await fs.writeFile("Satyam/hello.txt","Satyam Chaurasiya");
//     } catch (error) {
//         console.log(error.message)
//     }
// }
// createFolder();


// Read....

// async function readFolder() {
//   try {
//     const data = await fs.readdir("A:\Coading\PW\Backend\ 02.NodeJS Core Modules & Module System\Media",{withFileTypes:true,recursive:true})
//     console.log(data)
//   } catch (error) {
//     console.log(error.message)
//   }   
// }
// readFolder();
// We have to give the path..return in array format.... 


// console.log(__dirname) // give path of the folder..jis folder me run hoga uska path..
// console.log(__filename) // give path of the file..jis file me run hoga uska path..
// Both are work only in commonJS module..


// Method 2..

// async function readFolder() {
//   try {
//     const data = await fs.readdir(__dirname)
//     console.log(data)
//   } catch (error) {
//     console.log(error.message)
//   }   
// }
// readFolder();


// Method 3..

// async function readFolder() {
//   try {
//     const data = await fs.readdir(".")
//     console.log(data)
//   } catch (error) {
//     console.log(error.message)
//   }   
// }
// readFolder();

// H/W --> rm / rmdir


// async function readUsers(params) {
//     try {
//         const data = await fs.readFile("data/users.json","utf-8")
//         console.log(data);
//     } catch (error) {
//         console.log(error.message)
//     }
// }
// readUsers();


// Better approach..

// async function readUsers(params) {
//     try {
//         const data = await fs.readFile(path.join("data","users.json"),"utf-8")
//         console.log(data);
//     } catch (error) {
//         console.log(error.message)
//     }
// }
// readUsers();




// Path Module..
// const path = require("path") or

const path = require("node:path")


// console.log(path.join("data","users.json"))
// Automatically join/make path based on operating system..
//may return relative path..currently kis file,directory me kaam kr rahe ho..

// console.log(path.resolve("data","users.json"))
// Always gives absolute path..from root..(full path)..

// console.log(path.basename("A:\Coading\PW\Backend\02.NodeJS Core Modules & Module System\Media\Photos\2026\img.png")) 
//return the last path..

// console.log(path.extname("A:\Coading\PW\Backend\ 02.NodeJS Core Modules & Module System\Media\Photos\ 2026\img.png")) 
// Gives extension..(img.png --> .png)

// console.log(path.isAbsolute(__dirname))
// check path correct or not..(return true or false..)

// console.log(path.parse("A:\Coading\PW\Backend\02.NodeJS Core Modules & Module System\Media\Photos\2026\img.png"))
// Gives detail about directories and files..



// OS Module......
// we can know about the user's OS..
const os =require ("node:os");

console.log(os.arch());
console.log(os.availableParallelism());
// console.log(os.cpus());
console.log(os.cpus().length);
console.log(os.version());
console.log(os.userInfo());
console.log(os.machine());
console.log(os.uptime());
console.log(os.platform());
console.log(os.totalmem());
console.log(os.freemem());
console.log(os.release());
