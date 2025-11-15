const express = require ('express');
const mongoose = require('mongoose');
const blogRouter = require('./routes/blogRouter');
require('dotenv').config();


 
const app = express();
const PORT = process.env.PORT ||  3000;

// const dbURI = "mongodb+srv://Dwaynedebayo:123Kingdom@cluster0.rfco5qv.mongodb.net/classwork?appName=Cluster0"
const dbURI = process.env.MONGO_dbURI;

app.use (express.json())
app.use("/api/v2/", blogRouter)

const start = async () => {
    try {
        await mongoose.connect(dbURI)
        app.listen(PORT,()=>{
            console.log(`server is running on ${PORT}... and db is connected `);
            
        })
        
    } catch (error) {
        
    }
    
}
start()



        

 