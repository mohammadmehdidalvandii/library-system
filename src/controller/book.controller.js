const BookModel = require('../models/book');
const category =  require('../models/category');

const createBook = async (req , res)=>{
    try{
        const {title,author,category,publishedDate} = req.body;

        const existBook = await BookModel.findOne({title:title});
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

const deleteBookID = async (req, res)=>{
    try{
        const {id} = req.params;
        if(!id) return res.status(400).json({message:"ID is required"});

        const deleteBook = await BookModel.findOneAndDelete({_id:id});
        return res.status(200).json({
            message:`Deleted Book id => ${id}`,
            status:200,
            data:{deleteBook}
        })

    } catch(err){
        return res.status(500).json({
            message:"Deleted book by ID error =>",
            err:err.message,
        })
    }
}

    const getAllBooks = async (req, res)=>{
        const books = await BookModel.find({}).sort({publishedDate:-1}).populate('category' ,'name -_id');
        return res.status(200).json({
            message:"get all book successfully",
            status:200,
            data: books
        })
}

    const getBookID = async (req, res)=>{
        const {id} = req.params;
        if(!id) return res.status(400).json({message:"id is required"})
        const book = await BookModel.findOne({_id:id}).populate('category', 'name -_id')
        return res.status(200).json({
            message:"Get book id ",
            status:200,
            data: book
        })
    }

    const updataBookID = async (req, res)=>{
        const {id} = req.params;
        if(!id) return res.status(400).json({message:"id is required"});
        const {title , author } = req.body;
        


        const updataBook = await BookModel.findOneAndUpdate(
            {_id:id},
            {title},
            {new:true}
        )
        return res.status(200).json({
            message:"updated book",
            status:200,
            data:updataBook
        })

    }
module.exports = {
    createBook,
    deleteBookID,
    getAllBooks,
    getBookID,
    updataBookID
}