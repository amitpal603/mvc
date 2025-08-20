const Todo = require('../models/todoSchema')


const updateTodo = async(req,res) => {
    const {id} = req.params
    const {title,description} = req.body
    try {
        const UpdateTodo = await Todo.findByIdAndUpdate(id,{title,description,updatedAt: Date.now()})

        res.status(200).json({
            success: true,
            update: UpdateTodo
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:'Internal Server Error'
        })
        
    }
}

module.exports = updateTodo