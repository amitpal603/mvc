require("dotenv").config();
const jwt = require("jsonwebtoken");

const userAutho = async (req, res, next) => {
  const token = req.body.accessToken || req.cookies.accessToken

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "missing access token unauthorized user",
    });
  }

  try {
    const decode = jwt.verify(token, process.env.JWT_ACCESS_TOKEN);
    console.log(decode);
    req.userInfo = decode;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: `unauthorized user ${error.message}`,
    });
  }
};

module.exports = userAutho;
