// import OpenAI from "openai";
// import {Prompt} from "../model/prompt.model.js";
// const client = new OpenAI({
//   apiKey: process.env.OPENROUTER_API_KEY,
//   baseURL: "https://openrouter.ai/api/v1"
// });

// console.log(client.apiKey);
// export const sendprompt =  async (req, res) => {
//     const {content}=req.body;
// if (!content || content.trim() === "") {

//     return res.status(400).json({
//     error:"prompt content is required"
//     })}
//     try{
// const userprompt=await prompt.create({
// role:"user",content
// })
// // SEND TOC LIENT
// const aires = await client.chat.completions.create({
//   model: "deepseek/deepseek-chat:free",
//   messages: [{ role: "user", content: content }]
// });
//   console.log(aires.choices[0].message.content);  

// // save assiant prompt
// const assiant= await prompt.create({
// role:"user",
// content:aires
// })
// return res.status(200).json({
//     reply:aires
// })

// }
//   catch(error){
//     console.log("prompt is error",error)
//     return res.status(500).json({error:"something went wrong with ai"})
//   } 
   
// };
// import OpenAI from "openai";
// import Prompt from "../model/prompt.model.js";

// const client = new OpenAI({
//   apiKey: process.env.OPENROUTER_API_KEY,
//   baseURL: "https://openrouter.ai/api/v1"
// });

// export const sendprompt = async (req, res) => {
//   try {
//     const { content } = req.body;

//     if (!content || content.trim() === "") {
//       return res.status(400).json({
//         error: "prompt content is required"
//       });
//     }

//     // ✅ Save user prompt
//     await Prompt.create({
//       role: "user",
//       content
//     });

//     // ✅ AI call
//     const aires = await client.chat.completions.create({
//       model: "openchat/openchat-7b:free",
//       messages: [{ role: "user", content }]
//     });

//     const reply = aires.choices[0].message.content;

//     // ✅ Save AI response
//     await Prompt.create({
//       role: "assistant",
//       content: reply
//     });

//     return res.status(200).json({
//       reply
//     });

//   } catch (error) {
//     console.log("prompt error:", error);
//     return res.status(500).json({
//       error: "something went wrong with ai"
//     });
//   }
// };
import Bytez from "bytez.js";
import Prompt from "../model/prompt.model.js";

const sdk = new Bytez(process.env.BYTEZ_API_KEY);


const model = sdk.model("deepseek-ai/DeepSeek-R1")

export const sendprompt = async (req, res) => {
  try {
    const { content } = req.body;
    const  userId = req.userId;

    // ✅ validation
    if (!content || content.trim() === "") {
      return res.status(400).json({
        error: "prompt content is required"
      });
    }

    // ✅ Save user prompt
    await Prompt.create({
     userId,
      role: "user",
      content
    });

    // ✅ AI call (Bytez)
    const { error, output } = await model.run([
      { 
        userId,
        role: "assistant",
        content: content
      }
    ]);

    if (error) {
      console.log("Bytez error:", error);
      return res.status(500).json({
        error: "AI failed"
      });
    }

    // ✅ Extract reply (important)
    const reply = output?.text || JSON.stringify(output);

    // ✅ Save assistant response
    await Prompt.create({
        userId,
      role: "assistant",
      content: reply
    });

    return res.status(200).json({
      reply
    });

  } catch (err) {
    console.log("prompt error:", err);
    return res.status(500).json({
      error: "something went wrong with ai"
    });
  }
};