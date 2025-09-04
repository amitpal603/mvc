const express = require('express')
const router = express.Router()
const userAutho = require('../middleware/student-autho')

router.get('/studentAutho',userAutho,(req,res) => {
    res.status(200).json({
        success:true,
        message:'student visit this page'
    })
})

module.exports = router