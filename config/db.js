const mongoose = require('mongoose')
require('dotenv').config()

const connectDB = async() => {
    const con = process.env.MONGODB_URI
    try {
         mongoose.connect(con)
         console.log('Database connected successfully..');
         
    } catch (error) {
        console.log(error.message);
        
    }
}

module.exports = connectDB