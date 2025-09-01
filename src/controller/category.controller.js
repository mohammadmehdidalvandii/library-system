const CategoryModel = require('../models/category');

const createCategory = async (req , res)=>{
    try{
        const {name} = req.body;
        if(!name) return res.status(400).json({message:"Name for category is required"});

        const newCategory = await CategoryModel.create({name:name});
        return res.status(201).json({
            message:"Created category successfully ",
            status:201,
            data:{newCategory},
        })
    } catch (err){
        return res.status(500).json({
            message:"Created Category error =>",
            err:err.message
        })
    }
}


module.exports = {
    createCategory,
}