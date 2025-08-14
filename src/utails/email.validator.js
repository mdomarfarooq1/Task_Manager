import jwt from 'jsonwebtoken';
import { Resend } from 'resend';      
import dotenv from 'dotenv';    
import { VerificationTokenEmailtemplate, WelcomeEmailTemplate } from './email_templates.js';
dotenv.config(); // Load environment variables from .env file  

const resend = new Resend(process.env.RESEND_API_KEY); // Initialize Resend with your API key

export const sendVerificationEmail = async (email, VerificationToken) => {
    try {
        const { data, error } = await resend.emails.send({
            from: "Acme <onboarding@resend.dev>", // ⚠️ Change this to your verified sender if possible
            to: [email],
            subject: "Verify Your Email Address Now",
            html: `<p>Your verification token is: <strong>${VerificationToken}</strong></p>`,
        });

        console.log("✅ Resend Data:", data);
        console.log("❌ Resend Error:", error);

        if (error) {
            throw new Error(error.message || "Email send failed");
        }

    } catch (error) {
        console.error("🚨 Final error thrown:", error); // ← log the actual error object
        throw new Error("Failed to send verification email");
    }
};


// Function to welcome email
export const sendWelcomeEmail = async (email, name) => {
    try {
        const { data, error } = await resend.emails.send({
            from: "Acme <onboarding@resend.dev>",
            to: [email],
            subject: "Welcome to TASKO",
            html: WelcomeEmailTemplate.replace("{name}", name),

        });
    } catch (error) {
        console.log("Error sending welcome email:", error);
    }
};



// Function to generate JWT token

export const generateJWTToken = (res, userId) => {
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
        expiresIn: '7d' // Token valid for 7 day
    })


    res.cookie('token', token, {
        httpOnly: true, // Prevents client-side JavaScript from accessing the cookie
        secure: process.env.NODE_ENV === 'production', // Use secure cookies in production 
        samesite: 'Strict', // Prevents CSRF attacks
        maxAge: 7* 24 * 60 * 60 * 1000 // 1 day in milliseconds
    
    })
return token;
};

export const generateVerificationToken = () => Math.floor(100000 + Math.random() * 900000).toString();


export const sendPasswordResetEmail = async(email, resetURL) => {
    try {
        const { data, error } = await resend.emails.send({
            from: "Acme <onboarding@resend.dev>",
            to: [email],
            subject: "Reset your Password",
            html: `<p>Click the link below to reset your password:</p>
                   <a href="${resetURL}">Reset Password</a>`,

        });
    } catch (error) {
        console.log("Error sending reset password email:", error);
    }

};


export const sendResetSuccessfullEmail = async (email, name) => {
        try {
        const { data, error } = await resend.emails.send({
            from: "Acme <onboarding@resend.dev>",
            to: [email],
            subject: "Password Reset Successful",
            html: `<p>Hi ${name}</p> <p>Your password has been reset successfully.</p>`,

        });
    } catch (error) {
        console.log("Error Sending password reset:", error);
    }
    
};