import { UserModel } from "../model/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export const signup = async(req, res) => {
  try{
    let { username, email, password} = req.body;
    const usernameExists=await UserModel.findOne({username});
    if(usernameExists){
        return res.status(400).json({message: "Username already exists"});
    }
    const emailExists=await UserModel.findOne({email});
    if(emailExists){
        return res.status(400).json({message: "Email already exists"});
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await UserModel.create({username, email, password: hashedPassword});
    let token = jwt.sign({id: user._id}, process.env.JWT_SECRET);
    res.cookie("token", token, {
        httpOnly: true,
        maxAge: 7*24 * 60 * 60 * 1000,
        secure: process.env.NODE_ENV === "production",
    });
    res.status(201).json({message: "User created successfully", user});
  }catch(err){
    res.status(500).json({message: `signup Error ${err.message}`});
  }
}

export const login = async(req, res) => {
  try{
    let { email, password} = req.body;
    const user = await UserModel.findOne({email});
    if(!user){
        return res.status(400).json({message: "invalid email"});
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if(!isPasswordValid){
        return res.status(400).json({message: "Invalid password"});
    }
    let token = jwt.sign({id: user._id}, process.env.JWT_SECRET);
    res.cookie("token", token, {
        httpOnly: true,
        maxAge: 7*24 * 60 * 60 * 1000,
        secure: process.env.NODE_ENV === "production",
    });
    res.status(201).json({message: "User logged in successfully", user});
  }catch(err){
    res.status(500).json({message: `login Error ${err.message}`});
  }
}

export const logout = async(req, res) => {
  try{
    res.clearCookie("token");
    res.status(200).json({message: "User logged out successfully"});
  }catch(err){
    res.status(500).json({message: `logout Error ${err.message}`});
  }
}