import { uploadOnCloudinary } from "../config/cloudinary.js";
import {UserModel} from "../model/userModel.js";

export const getcurrentUser = async(req, res) => {
try{
const userid=req.user;
const user=await UserModel.findById(userid).select("-password");
res.status(200).json(user);

}catch(err){
    res.status(500).json({message:"getUser error"});
}
}

export const updateProfile=async(req,res)=>{
    try{
        let {name}=req.body;
        let imageUrl;
        if(req.file){
            imageUrl=await uploadOnCloudinary(req.file.path);
            console.log("imageUrl",imageUrl);
        }
        const updatedUser=await UserModel.findByIdAndUpdate(req.user,{
            name:name,
            image:imageUrl
        },{new:true}).select("-password");
        res.status(200).json(updatedUser);
    }catch(err){
      
        res.status(500).json({message:"updateProfile error", error: err.message});
    }
}

export const getotheruser=async(req,res)=>{
    try{
        let users=await UserModel.find({_id:{$ne:req.user}}).select("-password");
        res.status(200).json(users);
    }catch(err){
        res.status(500).json({message:"getotheruser error"});
    }
}
export const search=async(req,res)=>{
    try{
        let {query} = req.query;
        let users=await UserModel.find({
            $or:[
                {name:{$regex:query,$options:"i"}},
                {uasername:{$regex:query,$options:"i"}}
            ]
        }).select("-password");
        res.status(200).json(users);
    }catch(err){
        res.status(500).json({message:"search error"});
    }
}