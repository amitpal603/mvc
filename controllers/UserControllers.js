const User = require('../models/signUp')
const bcrypt = require('bcryptjs')

const SignUpUser = async(req,res) => {
    const {name,email,password,role} = req.body

    try {
        const CheckUser = await User.findOne({email})

        if(CheckUser){
            res.status(400).json({
                success:false,
                message:'User already Registered..please sign up another email..?'
            })
        }

        const salt = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(password,salt)

        const createUser = new User({
            name,
            email,
            password:hashPassword,
            role: role || 'student'
        })
        await createUser.save()

        res.status(201).json({
            success:true,
            message: "user SuccessFully register"
        })

    } catch (error) {
        res.status(500).json({
            success: true,
            message:"Internal server Error Sign up"
        })
    }
}

module.exports = SignUpUser