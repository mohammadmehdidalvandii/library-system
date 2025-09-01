const express = require('express');
const CategoryController = require('../controller/category.controller');

const router = express.Router();


router.post('/category', CategoryController.createCategory);


module.exports = router