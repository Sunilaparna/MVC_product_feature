const express = require('express');
const app = express();

const productRoutes = require('./routes/productRoutes');

app.use('/products',productRoutes);

app.listen(5000,()=>{
    console.log('Server is running');
});