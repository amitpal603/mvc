const Todo = require('../models/todoSchema')


const createTodo = async(req,res) => {
    const {title,description} = req.body
    try {
        const newTodo = new Todo({title,description})
        await newTodo.save()

        res.status(201).json({
            success: true,
            message:"create new Todo",
            todo: newTodo
        })
    } catch (error) {
         console.log(error.message);
        res.status(500).json({
            success:false,
            message: "Internal server Error"
        })
    }
}

const getTodo = async(req,res) => {
    const {id} = req.params
    try {
        const GetTodo = await Todo.findById(id)

        if(!GetTodo || GetTodo.length === 0){
            res.json({
                message: "there is not Todo.."
            })
        }

        res.status(200).json({
            success: true,
            data: GetTodo
        })
    } catch (error) {
        console.log(error.message);
        
         res.status(500).json({
            success:false,
            message: "Internal server Error"
        })
    }
}

const getTodoAll = async(req,res) => {
    
    try {
        const GetTodo = await Todo.find()

        if(!GetTodo || GetTodo.length === 0){
            res.json({
                message: "there is not Todo.."
            })
        }

        res.status(200).json({
            success: true,
            data: GetTodo
        })
    } catch (error) {
        console.log(error.message);
        
         res.status(500).json({
            success:false,
            message: "Internal server Error"
        })
    }
}

module.exports = {createTodo,getTodo,getTodoAll}