// ES module import..

// Types of Export..

// 1. Default Export..

// A module can have only one default export..
// import without using curly braces..
// Syntax..

//export default {object name}


// 2. Named Export..

// A module can have multiple named export..
// import using curly braces..


// Import of default export......

// import chat from "./chat.js"; // We have to mention file extension in ES module while importing..
// chat();  


// Import of Named export......

import chat,{deleteChat , readChat} from "./chat.js";
chat()


// We not have access of dirname & filename in ESmodule only have in CommonJS..
// console.log(__dirname);
// console.log(__filename);

// in ESmodule we use..basically in new version of nodeJS..
console.log(import.meta.dirname);
console.log(import.meta.filename);

// We can not use in both module in same file or a project..

// Package.json --> It is a configuration file(Pahchan patra(Adhaar Card))..for a project..

// We mention detail in it that what type of module we used..and many other things..

// To generate package.json file we need to run --> npm init(it initialises the project..) command in terminal..

// we have to use npm init -y --> (yes to all ques..)


// in package.json file..

// "type" : "commonjs"  --> for commonJS module
// "type" : "module"  --> for ES module



// Use of CommonJs module in ES module..(using createRequire)
// Import extrnal package/library where fuctionality is not given to use in ES module..
// by creating own require..

import{createRequire} from "node:module"
const require=createRequire(import.meta.url)
// CJS module..
const Product=require("./product.cjs");
Product.createProduct();
Product.updateProduct();
// bhu



