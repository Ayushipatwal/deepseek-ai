import React from "react";
import {  Navigate,Routes, Route } from "react-router-dom";
import Home from "./component/home";
import Signup from "./component/Signup";
import Login from "./component/Login";
import { useAuth } from "./context/AuthProvider";


const App = () => {
 
  const[authUser]= useAuth();
  console.log(authUser);

  return<>
  <div>
    <Routes>
      <Route path ="/"  element ={ authUser ?<Home />:<Navigate to={"/login"}/>}/>
      <Route path ="/login" element ={ authUser ? <Navigate to ={"/"}/>:<Login/>}/>
      <Route path ="/signup" element ={ authUser ? <Navigate to ={"/"}/>:<Signup/>}/>
    </Routes>
  {/* <Home />
  <Login/>
  <Signup/> */}
  </div>
  </> ;
};

export default App;
