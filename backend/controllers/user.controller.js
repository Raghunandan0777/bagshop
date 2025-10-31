import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import {v2 as cloudinary} from "cloudinary";


export const registerUser = async (req, res) => {

try {

    const {name, email, password} = req.body;
    const existingUser = await User.findOne({email});
    
    if(existingUser){
        return res.status(400).json({message: "User already exists"});
    }
    const user = new User({
        name,
        email,
        password,
    })
    await user.save();
    const token = user.generateAuthToken();
    res.status(201).json({user, token});



} catch (error) {
    res.status(500).json({message: "Internal server error"});
}
}


// login user controller

export const loginUser = async (req, res) => {

    try {
        const {email,password} = req.body;

       const user = await User.findOne({email})

       if(!user){
        res.status(401).json("user already register")
       }

       const isMatch = await user.comparePassword(password)

       if(!isMatch){
        res.status(401).json("invalid password")
       }

       const token = user.generateAuthToken();

       res.cookie("token", token) 
       res.status(201).json({user,token})
    } catch (error) {
        res.status(400).json(error.message)
        
    }


}


// logout

export const logoutUser = async (req, res) => {
  try {
    res.status(200).json({ message: "Logout successful. Please remove token on client side." });
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
