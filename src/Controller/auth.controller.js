const userModel = require('../Models/user.model')
const jwt = require('jsonwebtoken')


// Registration controller
//post /api/auth/register

async function register(req,res){
const {email, name, Password: password} = req.body

// Validate required fields
if (!email || !name || !password) {
    return res.status(400).json({
        success: false,
        message: "Email, name, and password are required"
    })
}

const isExists = await userModel.findOne({
    email: email
})
if(isExists){
    return res.status(400).json({
        success : false,
        message : "User already exists with this email"
    })
}

const user = await userModel.create({
    email,
    name,
    password,
})
const token= jwt.sign({id : user._id},process.env.jwt_secret)
res.cookie("token",token)
res.status(201).json({
    success : true,
    message : "User registered successfully",
    user:{
        _id : user._id,
        email : user.email,
        name : user.name,
        token :token
    }
})
}



//login controller
//post /api/auth/login

async function Login(req,res){
console.log('Login body:', req.body);
const {email, Password: password} = req.body

// Validate required fields
if (!email || !password) {
    return res.status(400).json({
        success: false,
        message: "Email and password are required"
    })
}

const user = await userModel.findOne({email}).select("+password")

if(!user){
    return res.status(400).json({message : "Invalid email or password"})
    
}

console.log('User found:', user.email, 'Password in DB:', user.password ? 'exists' : 'undefined');
const isMatch = await user.comparePassword(password)

if(!isMatch){
        return res.status(400).json({message : "Invalid email or password  "})
    }

    const token = jwt.sign({id : user._id},process.env.jwt_secret)
    res.cookie("token",token)

    res.status(200).json({
        success : true,
        message : "User Logged in successfully",
        user :{
            _id : user._id,
            email : user.email,
            name : user.name,
            token : token
        }
    })
}
module.exports = {register, Login}