const express = require('express');
const connectToDB = require('./config/db');
require('dotenv').config();

const app = express();

// parser json 
app.use(express.json());
app.use(express.urlencoded({extended:true}));


// connected to database
connectToDB();


// routing
const categoryRoutes = require('./routes/categoryRoute');
const bookRoutes = require('./routes/bookRoute');
app.use('/api/', categoryRoutes);
app.use('/api/', bookRoutes)




const port = 3000 ;

app.listen(port,()=>{
    console.log(`Server running on port ${port}`);
}).on('error',(error)=>{
    console.log('Error staring server',error)
})