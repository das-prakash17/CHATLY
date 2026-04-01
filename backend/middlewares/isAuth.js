import jwt from "jsonwebtoken";
export const isAuth=async(req,res,next)=>{
    try{
        let token=req.cookies.token;
        if(!token){
            return res.status(401).json({message:"Unauthorized token"});
        }
        const decoded=await jwt.verify(token,process.env.JWT_SECRET);
        req.user=decoded.id;
        next();
        
    }catch(err){
        return res.status(401).json({message:"Invalid token"});
    }
}