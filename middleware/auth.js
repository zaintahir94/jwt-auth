const jwt = require('jsonwebtoken')
const {UnAuthenticated} = require("../errors/");

const authenticationMidddleware = async(req, res, next) => {


// token in headers auth
    const authHeader = req.headers.authorization

    if(!authHeader || !authHeader.startsWith('Bearer ')){
        throw new UnAuthenticated('Auth is not provided')
    }

    const token = authHeader.split(' ')[1]

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
    // saving as a Users data so we can also use it any where in controller
       const {id, username} = decoded
       req.user = {id, username}
next()
    } catch (error) {
        throw new UnAuthenticated('Not authorized to access this route')
    }
    
}

module.exports = authenticationMidddleware