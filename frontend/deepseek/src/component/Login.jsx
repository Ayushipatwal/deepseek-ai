import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye } from "lucide-react";
import axios from "axios"
import { useAuth } from "../context/AuthProvider";

const Login = () => {
    const [formData ,setformData] =useState({
       email:"",
       password:""

    })
    const [error ,seterror]=useState("");
    const[loading,setloading]=useState(false);
    const navigate=useNavigate()
    const [,setAuthUser]=useAuth()
    async function handleSignup() {
        setloading(true)
        seterror("")
  try {
    const {data} = await axios.post("http://localhost:4002/api/v1/user/login", {
  
      email: formData.email,
      password: formData.password,
    },{
        withCredentials:true
    }

);
console.log(data)
alert(data.message||"login succed")
localStorage.setItem("user",JSON.stringify(data.user))
localStorage.setItem("token",data.token)
setAuthUser(data.token)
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
        <h1 className="text-2xl font-bold text-center mb-6">Login</h1>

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
        {loading ? "loading..." :"login"}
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
        Haven't account?{" "}
          <Link
            to="/Signup"
            className="text-blue-600 font-medium hover:underline"
          >
            Signup
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
