import { User } from '../models/user.model.js';
import { generateJWTToken,  sendVerificationEmail, sendWelcomeEmail , generateVerificationToken, sendPasswordResetEmail, sendResetSuccessfullEmail} from '../utails/email.validator.js';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';



export const signup = async (req, res) => {
    const { name, email, password } = req.body;
    try {
      if(!name || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
      }
      const userAlreadyExists = await User.findOne({ email });
      if(userAlreadyExists) {
        return res.status(400).json({ message: "User already exists" });
      }
      
      const hashedPassword = await bcrypt.hash(password, 10);
      const VerificationToken = generateVerificationToken();
      const user =new User({
        name,
        email,
        password: hashedPassword,
        VerificationToken: VerificationToken,
        VerificationExpireAt: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
      })

        await user.save();

      generateJWTToken(res , user._id);

      await sendVerificationEmail(user.email, VerificationToken);

      res.status(201).json({
        SUCCESS: true,
        message: "User created successfully", 

        ...user._doc,
        password: undefined, // Exclude password from response
        
      });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
        
    }
};
//login function
export const login = async (req, res) => {
    const { email, password } = req.body;
    try {
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(400).json({ success: false, message: "User not found" });
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(400).json({ success: false, message: "Invalid password" });
      }
      const isVerified = user.isVerified;
      if (!isVerified) {
        return res.status(400).json({ success: false, message: "Email not verified" });
      }
      generateJWTToken(res, user._id);

      res.status(200).json({
        success: true,
        message: "Login successful",

      });


    } catch (error) {
      console.log("error logging in user:", error);
      res.status(500).json({ success: false, message: error.message });
    }
}

export const logout = async (req, res) => {
    res.clearCookie('token'); // Clear the JWT token cookie
    res.status(200).json({ success: true, message: "Logged out successfully" });
}

export const verifyEmail = async (req, res) => {
    const {code} = req.body;
    try {
        const user= await User.findOne({
            VerificationToken: code,
            VerificationExpireAt: { $gt: Date.now() }, // Check if token is still valid
        })
        if(!user) {
            return res.status(400).json({ success: false, message: "Invalid or expired verification token" });
        }
        user.isVerified = true;
        user.VerificationToken = undefined; // Clear the verification token
        user.VerificationExpireAt = undefined; // Clear the verification expiration time
        await user.save();

        await sendWelcomeEmail(user.email, user.name); // Assuming you have a function to send a welcome email

        res.status(200).json({ success: true, message: "Email verified successfully" });
    } catch (error) {
        console.error({success : false, message : error.message});
        
    }}


export const forgotPassword = async (req, res) => {
    const { email } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ success: false, message: "User not found" });
        }
        const resetPasswordToken = crypto.randomBytes(32).toString('hex');
        const resetPasswordExpireAt = Date.now() + 15 * 60 * 1000; // 15 minutes from now

        user.resetPasswordToken = resetPasswordToken;
        user.resetPasswordExpireAt = resetPasswordExpireAt;

        await user.save();
        await sendPasswordResetEmail(user.email, `${process.env.CLIENT_URL}/reset_password/${resetPasswordToken}`);

        res.status(200).json({ success: true, message: "Password reset email sent" });

      } catch (error) {
        console.log("Error in forgotPassword:", error);
        res.status(500).json({ success: false, message: error.message }); 
      }
    };


    export const resetPassword = async (req, res) => {
      try {
        const { token } = req.params;
        const { password } = req.body;
        const user = await User.findOne({
          resetPasswordToken: token,
          resetPasswordExpireAt: { $gt: Date.now() }, // Check if token is still valid
        })
        if (!user) {
          return res.status(400).json({ success: false, message: "Invalid or expired reset token" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        user.password = hashedPassword;
        user.resetPasswordToken = undefined; // Clear the reset token
        user.resetPasswordExpireAt = undefined; // Clear the reset expiration time

        await user.save();
        await sendResetSuccessfullEmail(user.email, user.name); // Optionally send a welcome email after password reset
        res.status(200).json({ success: true, message: "Password reset successfully" });
        

      } catch (error) {
        console.log("Error in resetPassword:", error);
        res.status(400).json({ success: false, message: error.message });
      }
    }


    export const checkAuth = async (req, res) => {
      try {
        const user =await User.findById(req.userId);
        if (!user) {
          return res.status(400).json({ success: false, message: "User not found" });
        }
        res.status(200).json({success: true, user:  {...user._doc, password: undefined} }); // Exclude password from response

      } catch (error) {
        console.log("Error in checkAuth:", error);
        res.status(400).json({ success: false, message: error.message });
        
      }}