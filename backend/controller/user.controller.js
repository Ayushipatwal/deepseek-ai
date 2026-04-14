


import { User } from "../model/user.model.js";
import bcrypt from "bcryptjs";
// import  config  from "dotenv";
import config from "../config.js"; 
import jwt from "jsonwebtoken"

export const signup = async (req, res) => {
    try {
        
        const { firstName, lastName, email, password } = req.body;

      
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(401).json({
                message: "User already exists"
            });
        }
        const hashpassword = await bcrypt.hash(password,10);

     
        const newUser = new User({
            firstName,
            lastName,
            email,
            password:hashpassword,
        });

        await newUser.save();

        return res.status(201).json({
            message: "User signup successful "
        });

    } catch (error) {
        console.log("Error in signup", error);
        return res.status(500).json({
            error: "Error in signup ❌"
        });
    }
};

export const login =  async (req, res) => {
try{
    const{email,password}=req.body;
    const user = await User.findOne({email:email})
    if (!user) {
  return res.status(400).json({ message: "Invalid credentials" });
}

    const ispasswordcorrct= await bcrypt.compare(password,user.password);
    if(!ispasswordcorrct){
        return res.status(403).json({
            errors:"invaild credential"
        })

    }

    //  USE JWT WALA
    // console.log(config.JWT_USER_PASSWORD);
    const token =jwt.sign({id:user._id},config.JWT_USER_PASSWORD ,{
        expiresIn :"1d"}
    )
    const cookieOption ={
        expires:new Date(Date.now()+24*60*60*1000),
        httpOnly:true,
        secure: process.env.NODE_ENV === "production",
        sameSite:"Strict"
}
    res.cookie("jwt",token ,cookieOption);
    
    return res.status(201).json({
        message:"user login succeeded",
        user, token
    });
}

catch(error){
    console.log("error in login", error);
    return res.status(500).json({
        error:"error in login"
    })
}

};

export const logout = (req, res) => {
    console.log("logout function...");
    try{
        res.clearCookie("jwt");
        // bYCHATGPT
    //         res.clearCookie("jwt", {
    //   httpOnly: true,
    //   secure: false,
    //   sameSite: "lax",
    //   path: "/"
    // });

        return res.status(200).json({
            message:"logout sucess"
        })

    }
    catch(error){
        console.log("loged out error",error);
        return res.status(500).json({
            error:"error in logout"
        })
    }
};

// export const logout = (req, res) => {
//   try {
//     res.clearCookie("jwt", {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "Strict"
//     });

//     return res.status(200).json({
//       message: "logout success"
//     });

//   } catch (error) {
//     console.log("logout error", error);
//     return res.status(500).json({
//       error: "error in logout"
//     });
//   }
// };