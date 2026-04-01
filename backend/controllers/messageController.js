import { ConversationModel } from "../model/conversation.model.js";
import { MessageModel } from "../model/message.modle.js";
import { uploadOnCloudinary } from "../config/cloudinary.js";
import { getreceiversocketid, io } from "../socket.io/socket.js";

export const sendmessage = async (req, res) => {
    
  try{
    
    let sender = req.user;
    let receiver = req.params.receiverid
    let {message} = req.body;
    let image;
    
    if(req.file){
        image = await uploadOnCloudinary(req.file.path);
    }
    let conversation=await ConversationModel.findOne({
        participants:{$all:[sender,receiver]}
    });
    let newMessage=await MessageModel.create({
        sender,receiver,message,image
    })
    if(!conversation){
        let conversation=await ConversationModel.create({
            participants:[sender,receiver],
            messages:[newMessage._id]
        })
    }else{
        conversation.messages.push(newMessage._id);
        await conversation.save();
    }
    const receiverSocketId = getreceiversocketid(receiver);
    if (receiverSocketId) {
        io.to(receiverSocketId).emit("receiveMessage", newMessage);
    }

    res.status(200).json({message:"Message sent successfully", newMessage});
  }catch(err){
    res.status(500).json({message: `sendmessage Error ${err.message}`});
  }
}

export const getMessages = async(req, res) => {
    try{
        let sender = req.user;
        let receiver = req.params.receiverid;
        let conversation=await ConversationModel.findOne({
        participants:{$all:[sender,receiver]}
    }).populate("messages");
    if(!conversation){
        return res.status(200).json({message:"No conversation found"})
    }
    return res.status(200).json({message:"Messages fetched successfully", conversation: conversation?.messages});
}catch(err){
    res.status(500).json({message: `getMessages Error ${err.message}`});
}
}