// import React from "react";
// import { Link } from "react-router-dom";

// const Signup = () => {
//   return (
//     <div>
//       <div>
//         {/* heading */}
//         <h1>Signup</h1>
//         {/* firstname */}
//         <div>
//           <input type="text" name="FirstName" placeholder="firstaname" />
//         </div>
//         {/* lastname */}
//           <div>
//           <input type="text" name="FirstName" placeholder="firstaname" />
//         </div>

//         {/* EMail */}
//           <div>
//           <input type="text" name="FirstName" placeholder="firstaname" />
//         </div>

//         {/* Password */}
//           <div>
//           <input type="text" name="Password" placeholder="Password" />
//         </div>
//         {/* ERROR */}
//         <span>ERROR</span>

//         {/* Terms and condition */}
//         <p>BY signup up or logging in ,you consent to Deepseek's <a href="Terms of use"></a> and <a href="Privacy Policy"></a></p>

// {/* signup btn */}
// <button>Signup</button>
// {/* limks */}
// <div>
//     <a href="">ALREADY REGISTERED</a>
// <Link to ={"/login"} >Login</Link>
// </div>

//       </div>
//     </div>
//   );
// };

// export default Signup;
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye } from "lucide-react";
import axios from "axios"

const Signup = () => {
    const [formData ,setformData] =useState({
        firstName :"",
       lastName:"",
       email:"",
       password:""

    })
    const [error ,seterror]=useState("");
    const[loading,setloading]=useState(false);
    const navigate=useNavigate()
    async function handleSignup() {
        setloading(true)
        seterror("")
  try {
    const {data} = await axios.post("http://localhost:4002/api/v1/user/signup", {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      password: formData.password,
    },{
        withCredentials:true
    }

);
alert(data.message||"signup succed")
navigate("/login")
 
  } catch (error) {
    console.error("Signup error:", error);
    const msg=error.response?.data?.message || "Something went wrong"
  console.log("RESPONSE:", error.response);
  console.log("REQUEST:", error.request);

    seterror(msg)
  } finally{
setloading(false)
  }
};
   
   function handlechange(e){
    const value =e.target.value
    const name=e.target.name
    setformData({
        ...formData,
        [name]: value
    })
   }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      {/* Card */}
      <div className="bg-[#1e1e1e]  text-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        {/* Heading */}
        <h1 className="text-2xl font-bold text-center mb-6">Signup</h1>

        {/* First Name */}
        <div className="mb-4">
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handlechange}
            placeholder="First Name"
            className="w-full px-4 py-2 border  border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Last Name */}
        <div className="mb-4">
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handlechange}
            placeholder="Last Name"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handlechange}
            placeholder="Email"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Password */}
        <div className=" mb-4 relative">
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handlechange}
            placeholder="Password"
            className="w-full px-4 py-2 border rounded-lg pr-10"
          />

          <span className="absolute right-3 top-3 cursor-pointer">
            <Eye size={18} />
          </span>
        </div>

        {/* Error Message */}
        
{error && <span className="text-red-500 text-sm mb-3"> {error} </span>}
       

        {/* Button Signup */}
        <button onClick={handleSignup}  disabled ={loading} className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
        {loading? "Signing..." :"Signup"}
        </button>

        {/* Terms */}
        <p className="text-xs text-gray-500 mt-4 text-center">
          By signing up, you agree to our{" "}
          <a href="/terms" className="text-blue-600 hover:underline">
            Terms of Use
          </a>{" "}
          and{" "}
          <a href="/privacy" className="text-blue-600 hover:underline">
            Privacy Policy
          </a>
        </p>

        {/* Login Link */}
        <p className="text-sm  flex justify-between text-center mt-4">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
