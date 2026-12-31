import { requireAuth} from '@clerk/express';
import user from "../models/Users.js";


export const protectRoute = [
    requireAuth(),
    async(req,res,next)=>{
        try {
            const clerkId = req.auth().userId;
            if(!clerkId) return res.status(401).json({message:"unauthorized - invalid token"});
            
            //find user in db by clerkId
            const user = await User.findOne({clerkId});

            if(!user) return res.status(404).json({message:"User not fornd"});

            //attach user to req
            req.user = user;

            next();
        }catch(error){
            console.log("Error in protectRoute middleware", error);
            res.status(500).json({messge: "Internal Server Error"});
        }
    }
]