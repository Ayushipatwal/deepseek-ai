import React, { useEffect, useRef } from "react";
import { Bot, Globe, ArrowUp, Paperclip } from "lucide-react";
import { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import SyntaxHighlighter from "react-syntax-highlighter";
import { tomorrow as codeTheme } from "react-syntax-highlighter/dist/esm/styles/hljs";



const Prompt = () => {
     const [inputvalue , setinputvalue]= useState("");
    const[typemessage,settypemessage] =useState("");
    const[prompt,setprompt]=useState([]);
    const[loading,setloading]=useState(false)

    const promptEndRef =useRef()

 useEffect(() => {
     const user =JSON.parse(localStorage.getItem("user"))
      const storedPrompt = localStorage.getItem(`promptHistory_${user._id}`, JSON.stringify(prompt));
     if(storedPrompt){
setprompt(JSON.parse (storedPrompt))
    }
   } , []);
useEffect(() => {
    const user =JSON.parse(localStorage.getItem("user"));
      localStorage.setItem(`promptHistory_${user._id}`, JSON.stringify(prompt));
    }
  , [prompt]);




    useEffect(()=>{
      promptEndRef.current?.scrollIntoView({behaviour:"smooth"})
    },[prompt,loading])

    console.log(prompt)
 async function handlesend(){
    const trimmed =inputvalue.trim()
    if(!trimmed) return
    settypemessage(trimmed)
    setinputvalue("")
    setloading(true)


try{
  const token =localStorage.getItem("token")
 const{data}=await axios.post("http://localhost:4002/api/v1/deepseekai/prompt",
{content:trimmed},{
  headers:{
    Authorization:`Bearer ${token}`
  },
  withCredentials:true
}
 )
setprompt((prev)=>[
  ...prev,{
    role:"user",content:trimmed},

  {role:"assistant",content:data.reply}
])

}catch(error){
  setprompt((prev)=>[
  ...prev,{
    role:"user",content:trimmed},

  {role:"assistant",content:"HELLO USER AI IS NOT RESPONSING IT'SS ON BREAK!! "}
])

}
finally{
  setloading(false)
  settypemessage(null)
}



 }






function handledown(e){
    if(e.key ==="Enter"){
        handlesend()
    }
}
  return (
    <div className="flex flex-col items-center justify-between flex-1 w-full px-4 pb-4">
      {/* greeting */}
      {/* div start */}
      <div className="mt-16 text-center">


        {/* innerdiv */}
        <div className="flex items-center justify-center gap-2">
          <img src="mage.123" alt="photo" className="h-8" />
          <h1 className=" text-3xl font-semibold text-white mb-2">
            HI I'M DeepSeek
          </h1>
        </div>
        {/* inner div */}
        <p className="text-gray-400 text-base mt-2">HOW CAN I HELP YOU</p>
      </div>
      {/* div end */}


      {/*-PROMPT TYPE MESSAGE*/}

      
        {/* <div className="w-full  max-w-4xl flex-1 overflow-y-auto mt-6 mb-4 space-y-4 max-h-[60vh] px-1">
          {typemessage &&(
            <div className="w-full flex justify-end ">
                  <div className="bg-blue-500 text-white self-end max-w-[75%]  text-center rounded-xl px-4 py-2">{typemessage}</div>
            </div>
          )}
          
        </div> */}

 <div className="w-full max-w-4xl flex-1 overflow-y-auto mt-6 mb-4 space-y-4 max-h-[60vh] px-1">
  {prompt.map((msg, index) => (
    <div
      key={index}
      className={`w-full flex ${
        msg.role === "user" ? "justify-end" : "justify-start"
      }`}
    >
      {msg.role === "assistant" ? (
        <div className="bg-gray-700 text-white px-4 py-2 rounded-lg max-w-[80%] prose prose-invert">
          
          <ReactMarkdown
  remarkPlugins={[remarkGfm]}
  components={{
    code({ inline, className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || "");

      return !inline && match ? (
        <SyntaxHighlighter
          style={codeTheme}
          language={match[1]}
          PreTag="div"
          {...props}
        >
          {String(children).replace(/\n$/, "")}
        </SyntaxHighlighter>
      ) : (
        <code className="bg-gray-800 px-1 rounded">
          {children}
        </code>
      );
    },
  }}
>
  {msg.content}
</ReactMarkdown>
         

        </div>
      ) : (
        <div className="bg-indigo-600 text-white px-4 py-2 rounded-lg max-w-[80%]">
          {msg.content}
        </div>
      )}
    </div>
  ))}



{loading && typemessage && (
  <div className="bg-indigo-600 text-white ml-auto break-word self-end px-4 py-2 rounded-lg max-w-[30%]">{typemessage}</div>
)}

{loading&& (

<div className="flex justify-start w-full">{""}
    <div className="bg-[#232323] text-white text-sm rounded-xl">loading</div>

</div>

)}

</div>

      {/* INPUT VALUE BOX*/}

      <div className="w-full max-w-4xl relative mt-auto">
        <div className="bg-[#2f2f2f] rounded-4xl px-6 py-8 shadow-md">
          <input
            type="text"
            value={inputvalue}
            onChange={(e)=>setinputvalue(e.target.value)}
            onKeyDown={handledown}
            placeholder="message Deepseek"
            className="bg-transparent
            w-full
            text-white
            placeholder-gray-400
            text-lg
            outline-none"
          />
          <div className=" flex items-center justify-between mt-4 gap-4">
            <div className="flex gap-2">
              <button className="flex items-center gap-2 border border-gray-500 text-white text-base px-3 py-1.5 rounded-full hover:bg-blue-800 transition">
                {" "}
                <Bot  className="w-4 h-4"/> DeepThink (R1)
              </button>
              <button className="flex item-center gap-2 border  border-gray-500 text-white text-base px-3 py-1.5 rounded-full hover:bg-blue-800 transition">
                <Globe  className="w-4 h-4" /> Serach
              </button>
            </div>
            <div>
              <button className="  text-white text-base px-3 py-1.5 rounded-full hover:bg-blue-800 transition">
                {" "}
                <Paperclip   className="w-4 h-4"/>{" "}
              </button>
              <button  className="   text-white text-base px-3 py-1.5 rounded-full hover:bg-blue-800 transition" onClick={handlesend}>
                
                <ArrowUp  className="w-4 h-4" />{" "}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Prompt;
