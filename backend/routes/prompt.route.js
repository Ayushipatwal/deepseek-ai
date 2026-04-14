import express from 'express'
import { sendprompt } from '../controller/prompt.controller.js';
import userMiddleawre from '../middleware/prompt.middleware.js';

const router =express.Router()

router.post("/prompt" ,userMiddleawre, sendprompt)
export default router;



// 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