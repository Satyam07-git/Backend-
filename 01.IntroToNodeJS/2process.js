// Process --> When program is running..

// console.log(process)
// console.log(Process.version)  // node.js version..
// console.log(process.pid)  // Process id..
// console.log(process.platform) // Laptop version..Windows -> win32 , MacOS -> darwin, Linux -> Linix
// console.log(process.uptime()) // seconds since process is up/running/started..
// setTimeout(()=>{
//     console.log(process.uptime())
// },2000);

// console.log(process.arch) // System/laptop architecture..wind-> x64..



// Command line argument..

// console.log(process.argv) // Gives nodeJS path and file path..and it is an array..

// let name = process.argv[2]
// console.log(`Hii,${name}`)

// let num1 = Number(process.argv[2])
// let num2 = Number(process.argv[3])
// console.log(num1+num2)

let num1 = Number(process.argv[2])
let operator = process.argv[3]
let num2 = Number(process.argv[4])
if(operator === "+"){
    console.log(num1+num2)
}else if(operator==="*"){
    console.log(num1*num2)
}
