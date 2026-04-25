const express = require('express');
const router = express.Router();

const productController = require('../controller/productController');

router.get('/', productController.getProducts);
router.get('/add',productController.addProduct);

module.exports = router;