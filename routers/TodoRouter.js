const {createTodo,getTodo} = require('../controllers/todoController')
const express = require('express')
const router = express.Router()


router.post('/todo',createTodo)
router.get('/todo:id',getTodo)

module.exports = router