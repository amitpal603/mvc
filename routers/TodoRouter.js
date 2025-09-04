const {createTodo,getTodo,getTodoAll} = require('../controllers/todoController')
const express = require('express')
const router = express.Router()
const getTodo1 = require('../controllers/getTodo')
const updateTodo = require('../controllers/updateTodo')
const deleteTodo = require('../controllers/deleteTodo')
const {SignUpUser,loginUser} = require('../controllers/UserControllers')


router.post('/todo',createTodo)
router.get('/todo/:id',getTodo)
router.get('/get/all',getTodoAll)
router.get('/get',getTodo1)
router.put('/update/:id',updateTodo)
router.delete('/delete/:id',deleteTodo)
router.post('/user',SignUpUser)
router.post('/login',loginUser)

module.exports = router