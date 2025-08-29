const mongoose = require('mongoose')

const SignSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:['student','admin'],
        default: 'student'
    }
},{timestamps:true})

const User = mongoose.model('User',SignSchema)

module.exports = User