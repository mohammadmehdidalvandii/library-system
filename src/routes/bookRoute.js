const express = require('express');
const BookController = require('../controller/book.controller');

const router = express.Router();

router.post('/book', BookController.createBook);
router.delete('/book/:id', BookController.deleteBookID)


module.exports = router