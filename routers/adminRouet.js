const express = require('express')
const router = express.Router()
const userAutho = require('../middleware/student-autho')
const adminAuthorization = require('../middleware/admin')

router.get('/adminAutho',userAutho,adminAuthorization,(req,res) => {
    res.status(200).json({
        success:true,
        message:'admin visit this page'
    })
})

module.exports = router