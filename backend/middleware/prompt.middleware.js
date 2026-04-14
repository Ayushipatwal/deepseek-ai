import jwt from "jsonwebtoken"
import config from "../config.js";

function userMiddleawre(req,res,next){
      console.log(req.headers);
const authHeader =req.headers.authorization
if(!authHeader||!authHeader.startsWith("Bearer ")){
    return res.status(401).json({
        error:"no token provide"
    })
}
const token =authHeader.split(" ")[1];
try{
     const decoded=jwt.verify(token, config.JWT_USER_PASSWORD)
    console.log(decoded);
    req.userId=decoded.id;
    next()
}
catch(error){
    return res.status(401).json({
        error:"invaild token or expired"
    })
}
}
export default userMiddleawre;