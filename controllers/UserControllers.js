const User = require("../models/signUp");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const SignUpUser = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    const CheckUser = await User.findOne({ email });

    if (CheckUser) {
      res.status(400).json({
        success: false,
        message: "User already Registered..please sign up another email..?",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    const createUser = new User({
      name,
      email,
      password: hashPassword,
      role: role || "student",
    });
    await createUser.save();

    res.status(201).json({
      success: true,
      message: "user SuccessFully register",
    });
  } catch (error) {
    res.status(500).json({
      success: true,
      message: "Internal server Error Sign up",
    });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email })

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User do not exist so please sign up .. ?",
      });
    }

    const isPassword = await bcrypt.compare(password, user.password);

    if (!isPassword) {
      return res.status(400).json({
        success: false,
        message: "Invalid Password",
      });
    }
    const payload = {
      userId: user._id,
      role: user.role
    };

    const accessToken = jwt.sign(payload, process.env.JWT_ACCESS_TOKEN, {
      expiresIn: "7d",
    })

    res.cookie("accessToken",accessToken,{httpOnly:true})

    res.status(200).json({
        success:true,
        message:'login successfully..',
        accessToken,
        payload
    })
  } catch (error) {
    res.status(500).json({
      success: true,
      message: "Internal server Error login",
    });
  }
};

module.exports = { SignUpUser, loginUser };
