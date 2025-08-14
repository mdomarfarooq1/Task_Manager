import mongoose from "mongoose";        

const usersSchema = new mongoose.Schema({  
    name: {
        type: String,
        required: true,
    },
    email: { 
        type: String, 
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    isVerified: {
        type: Boolean,
        default: false,
    }, 
    resetPasswordToken: String,
    resetPasswordExpireAt: Date,
    VerificationToken: String,
    VerificationExpireAt: Date, 
    
})

export const User = mongoose.model("User", usersSchema); 