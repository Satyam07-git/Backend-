// Environment Variables....It's like secrets..
// Sensitive information,credencials,id,password etc..

// command line prompt..to set..

//  $env:DB_PASSWORD ="pass"                    
// >> node 3env.js
//  $env:DB_USERNAME ="db"                    
// >> node 3env.js

// const DB_USERNAME = process.env.DB_USERNAME
// const DB_PASSWORD = process.env.DB_PASSWORD
// console.log(DB_USERNAME)
// console.log(DB_PASSWORD)


let DB_USERNAME;
let DB_PASSWORD;
const NODE_ENV = process.env.NODE_ENV || "development";
if(NODE_ENV==="development"){
    // do some work
} else if (NODE_ENV === "production"){
   // do some work
}

// Environment..Development, Testing, Production..
