const BookModel = require('../models/book');


const createBook = async (req , res)=>{
    try{
        const {title,author,category,publishedDate} = req.body;

        const existBook = await BookModel.findOne({title:title});
        console.log("exist book" , existBook)
        if(existBook) return res.status(400).json({message:"Book already "})

        if(!title || !author || !category){
            return res.status(400).json({
                message:"title , author , category is required",
                status:400,
            })
        }

        const newBook  = await BookModel.create({
            title,
            author,
            category,
            publishedDate:  Date.now()
        });

        return res.status(201).json({
            message:"created book successfully ✅",
            status:201,
            data:{newBook}
        });


    } catch (err){
        return res.status(500).json({
            message:"Created Book error",
            err:err.message,
        })
    }
}

module.exports = {
    createBook,
}