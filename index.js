const express = require('express');
const dotenv=require('dotenv');
const path=require('path');
const cors= require('cors');
const { GoogleGenAI }=require('@google/genai');

dotenv.config();

const app=express();

app.use(cors());

const port=3000;

app.use(express.json());
app.use(express.static("public"));

app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"public","index.html"));
});

app.post("/ask", async (req,res)=>{

    try {
    const {prompt}=req.body;
    const ai=new GoogleGenAI({apiKey:process.env.GEMINI_API_KEY});

    const responseFromAI= await ai.models.generateContent({
        model:"gemini-2.5-flash",
        contents:prompt
    });

    console.log(responseFromAI.text);
    res.status(200).json({response:responseFromAI.text})
        
    } catch (error) {
        console.log(error);
        res.status(500).json({error:"Something went wrong"}) 
    }
});

app.listen(port,()=>{
    console.log(`Server running on http://localhost:${port}`);
    console.log("Loaded Key:", process.env.GEMINI_API_KEY ? "Exists":"Missing");
});



