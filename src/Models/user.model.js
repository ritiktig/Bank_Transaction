const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const userSchema = new mongoose.Schema({
    email : {
        type : String,
        required : [true,"Email is required for creating a user"],
        trim: true,
        lowercase: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address'],
        unique : [true, "Email already exists"],
    },
    name : {
        type : String,
        required : [true,"Name is required for creating a user"],
        trim: true,
    },

    password: {
        type: String,
        required: [true, "Password is required for creating a user"],
        minlenght: [6, "Password must be at least 6 characters long"],
        select : false,
    }

},{
    timestamps : true
    })

userSchema.pre("save", async function(){
    if(this.isModified("password")){
        this.password = await bcrypt.hash(this.password, 10);
    }
})

userSchema.methods.comparePassword = async function(password){
    return await bcrypt.compare(password,this.password) 

}

const UserModel  = mongoose.model("User",userSchema)

module.exports = UserModel 