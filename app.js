require("dotenv").config()
let genai = require('@google/genai');

let ai = new genai.GoogleGenAI({
    apiKey:process.env.GEMINI_API_KEY

});

async function main() {
    //calling api for ai
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: "Explain what is AI with some example",
    });
    console.log(response.text);
}

main();