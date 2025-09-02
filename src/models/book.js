const mongoose = require("mongoose");
require('./category')

const schema = new  mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    author:{
        type:String,
        required:true,
    },
    category:{
        type:mongoose.Types.ObjectId,
        ref:'Category',
    },
    publishedDate:{
        type:Date
    }
});

const model = mongoose.models.Book || mongoose.model('Book', schema);

module.exports = model;