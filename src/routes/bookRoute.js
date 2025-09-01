const express = require('express');
const BookController = require('../controller/book.controller');

const router = express.Router();

router.post('/book', BookController.createBook);


module.exports = router