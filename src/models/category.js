const mongoose  = require('mongoose');

const schema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true,
    }
});


const model = mongoose.models.Category || mongoose.model('Category',schema);

module.exports = model