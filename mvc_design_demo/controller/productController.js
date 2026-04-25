const {Product,products} = require('../model/productModel');
const productView = require('../view/productView');

exports.getProducts = (req,res)=>{
    res.send(productView.renderProducts(products));
};

exports.addProduct = (req,res)=>{
    const {name,price,color} = req.query;

    if(!name || !price || !color){
        return res.send("Invalid Input");
    }
    
    const newProduct = new Product(name,price,color);
    products.push(newProduct);

    res.redirect("/products");
}