// // const express =require("express");
// import express from "express";
// import dotenv from "dotenv";
// import mongoose from "mongoose";
// import userRoutes from "./routes/user.routes.js";

// dotenv.config()
// const app = express();
// const mongodb_url = process.env.mongodb_url
// const port = process.env.PORT || 3000;
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// // YE RHA MONGODB
// mongoose.connect(mongodb_url).then(() => console.log("connected to mongodb")).catch((error) => console.log("Mongodb connection error", error))
// // Middleawre


// // ROUTES START
// // app.get("/", (req, res) => {
// //     res.send("ae enginner hlo");
// // });
// app.use("/api/v1/user", userRoutes)

// app.listen(port, () => {
//     console.log(`i am amern stack debveloper ${port}`);
// });
import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import userRoutes from "./routes/user.routes.js";
import cookieParser from "cookie-parser";
import promptRoutes from  "./routes/prompt.route.js"
import cors from "cors"


dotenv.config();

const app = express();
const mongodb_url = process.env.mongodb_url;
const port = process.env.PORT || 3000;


// app.use(
//     cors({
//         origin:process.env.FRONTEND_URL,
//         credentials:true,
//         methods:["GET","POST","PUT","DELETE"],
//         allowedHeaders:["Content-Type", "Authorization"]
//     })
// )

;
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));



// ✅ MIDDLEWARE FIRST — before everything
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
// ✅ MONGODB
mongoose.connect(mongodb_url)
    .then(() => console.log("connected to mongodb ✅"))
    .catch((error) => console.log("Mongodb connection error ❌", error));

// ✅ ROUTES LAST
app.use("/api/v1/user", userRoutes);
app.use("/api/v1/deepseekai",promptRoutes);
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});