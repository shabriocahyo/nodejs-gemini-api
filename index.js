import 'dotenv/config';
import express from 'express';
import multer from 'multer';
import fs from 'fs/promises';
import { GoogleGenAI } from "@google/genai";

const app = express();
const upload = multer();
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// **Set your default Gemini model here:**
const GEMINI_MODEL = "gemini-2.5-flash";

app.use(express.json());

app.post('/generate-text', async (req, res) => {
    // Ambil prompt dari body request
    const { prompt } = req.body;

    // Jika tidak ada prompt, kirim error
    if (!prompt) {
        return res.status(400).json({ message: "Prompt is required" });
    }

    try {
        // Inisialisasi model
        const model = genAI.getGenerativeModel({ model: GEMINI_MODEL });

        // Generate content dari prompt
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Kirim hasil sebagai response
        res.status(200).json({ result: text });

    } catch (e) {
        // Tangani jika ada error dari API
        console.log(e);
        res.status(500).json({ message: "Error generating content" });
    }
});




const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server ready on http://localhost:${PORT}`));