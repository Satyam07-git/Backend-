// Server --> Always ON & wait for incoming request.... 

// have to make http server..for this..
//We have a built in http module..

// Port no. --> We need it run server on our machine/laptop..
// A port number is a logical number used to identify a specific application or service running on a computer or network.


import http from "node:http";

const shoes = [{Title:"Adidas",price:"2200"},{Title:"Nike",price:"3600"},{Title:"RedTape",price:"1500"}]

const phones = [{Title:"Apple",price:"220000"},{Title:"Samsung",price:"36000"},{Title:"Oppo",price:"15000"}]



const server = http.createServer((req,res) =>{
    // console.log("Request has arrived");
    // // console.log(req);
    console.log("HTTP Method",req.method)
    // console.log("Headers ",req.headers)
    // console.log("URL ",req.url)

    // let url = req.url;
    let {url , method} = req;

    if (url === "/") {
        res.setHeader("Content-Type", "text/html");
        res.end("<h1>Welcome to ecommerce website</h1>");

    } else if (url === "/shoes" && method === "GET") {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(shoes));

    } else if (url === "/shoes" && method === "POST") {

        req.on("data" , (chunks)=>{
            // console.log(JSON.parse(chunks.toString()));
            shoes.push (JSON.parse(chunks.toString()));
        })

        res.setHeader("Content-Type", "application/json");
        res.end("Shoes added");
    } else if (url === "/phones") {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(phones));

    } else {
        res.statusCode = 404;
        res.end("Not Found");
    }



    // console.log(res) // we usually don't console response..
    // res.statusCode = "201" 
    // res.end("Hello,this is response") // Response send..

    // res.end("<h1>Satyam Chaurasiya</h1>") // we can also send html code/file..

    // res.setHeader("Content-type" , "text/plain") // what type of content are you serving.... 

    // res.setHeader("Content-type" , "application/json")

    // res.end(JSON.stringify({name:"Satyam",age:"22"}))

}); // Returns a new instance(save the copy of the server in the server variable) of Server....


server.listen(3000 , () =>{
    console.log("Server started on port" ,3000)
});






