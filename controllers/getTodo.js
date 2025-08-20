const Todo = require('../models/todoSchema')


const getTodo1 = async(req,res) => {
    try {
        const GetTodo = await Todo.find({})

        res.status(200).json({
            success: true,
            todo: GetTodo
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:'Internal Server Error'
        })
        
    }
}

module.exports = getTodo1