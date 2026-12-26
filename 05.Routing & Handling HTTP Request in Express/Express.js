import express from "express"

import products from "./products.json" with {type : 'json'};

const app = express(); // instance

//middleware..
app.use(express.text())
app.use(express.json())

// // Home route configure....
// app.get("/",(req,res)=>{
//     res.status(201)
//     res.send("Hii")
// })

// app.get("/about" ,(req,res)=>{
//     req.send("About")
// })


// app.get("/contact" ,(req,res)=>{
//     req.send("Contact")
// })


// Sending data to backend..

// 1.Request Parameter..
const students = [
    {
        id : 1,
        name : "Satyam",
        age:20
    },
    {
        id : 2,
        name : "Shivam",
        age:18
    },
    {
        id : 3,
        name : "Rahul",
        age:19
    },
    {
        id : 4,
        name : "Vipin",
        age:16
    }
]


app.get("/student/:id",(req,res)=>{
    // console.log(req.params)  // return an object of parameters 
    const {id} = req.params;
    let student = students.find((std) => std.id === Number(id));
    // res.send(student);
    if(student){
        return res.json(student); // use return to tackle futher execution..
    }else{
        // res.status(404)
        // res.json({message: `student not found with id=${id}`})

        //by method chaining..
        res.status(404).json({message: `student not found with id=${id}`})

    }
}) 


// 2. Request Query Parameter..

app.get("/products",(req,res) =>{
    // console.log(res.query);
    // res.json(products)

    // console.log(req.headers);
    console.log(req.headers["tokens"]);

    const {name} = req.query;
    let result =[...products];
    if(name){
        result = result.filter((p)=>
        p.name.toLocaleLowerCase().includes(name.toLocaleLowerCase()),
    );
    if(result.length){
        return res.json(result);
    }
    return res.status(404).json({message : "Product not found"})
    }
    res.json(result);
})


//3.Body request....

app.post("/products", (req, res) => {
    // console.log(req.headers["content-type"]);
    // console.log(req.body);
    const { name, category, price } = req.body;
    let newId = products.length + 1;
    let newProduct = {
        id: newId,
        name,
        category,
        price,
        rating: 0
    };
    products.push(newProduct);

    res.status(201).json({
        data: newProduct,
        message: "Product Created Successfully"
    });
});



app.listen(5000, () => {
    console.log("Server is running on port",5000)
})