import { chatClient } from "../lib/stream.js";

export async function getStreamToken(req,res) {
    try{
        //use clerkid for stream (not mongodb id)=> it should not match the id we have in the stream dashboard
        const token = chatClient.Token(req.user.clerkId);

        res.status(200).json({
            token,
            userId: req.user.clerkId,
            userName: req.user.name,
            userImage: req.user.image,
        });
    }catch(error){
        console.log("Error in getStreamToken controller:",error.massage);
        res.status(500).json({message:"Inernal server error"});
    }
}