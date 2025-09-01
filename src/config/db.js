const mongoose = require('mongoose');

const connectToDB = async ()=>{
    try{
        if(mongoose.connections[0].readyState){
            console.log("using database connection");
            return true
        };
        const connection = await mongoose.connect('mongodb://localhost:27017/library-system',{
            useNewUrlParser:true,
            useUnifiedTopology:true
        });
        if(connection){
            console.log('Connected to mongoDB successfully ✅');
            return true
        }
    } catch(error){
        console.log("Database connection is error " , error),
        process.exit(1)
    }
};

module.exports = connectToDB