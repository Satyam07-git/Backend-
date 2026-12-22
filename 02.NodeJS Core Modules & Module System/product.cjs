function createProduct(){
    console.log("Create Product")
}

function updateProduct(){
    console.log("Update Product")
}

// In commanJS....jo pahle se use hota aa raha ahi nodeJS me..
// Export this module in other file..
// First we have to allow which we want to export..
module.exports={
    createProduct,
    updateProduct
} // It's an object..