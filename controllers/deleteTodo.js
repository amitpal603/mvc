const Todo = require('../models/todoSchema')


const deleteTodo = async(req,res) => {
    const {id} = req.params
    try {
        const DeleteTodo = await Todo.findByIdAndDelete(id)

        res.status(200).json({
            success: true,
            update: DeleteTodo
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:'Internal Server Error'
        })
        
    }
}

module.exports = deleteTodo