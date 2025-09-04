
const adminAuthorization = (req,res,next) => {
    const {role} = req.userInfo

    if(role !== 'admin'){
        return res.status(401).json({
            success:false,
            message:'this only access admin'
        })
    }
    next()
}

module.exports = adminAuthorization