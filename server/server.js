import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "✅ Serveur actif - Groq" });
});

app.post("/api/generate-text", async (req, res) => {
  const { prompt } = req.body;
  
  if (!prompt) {
    return res.status(400).json({ error: "Le prompt est vide!" });
  }
  
  try {
    console.log("📝 Envoi à Groq...");
    
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "system",
            content: "Tu es un correcteur professionnel. Corrige l'orthographe, la grammaire et améliore le style en français. Donne uniquement le texte corrigé, sans explications."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 500
      })
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      console.error("❌ Erreur Groq:", data);
      throw new Error(data.error?.message || "Erreur Groq");
    }
    
    const result = data.choices[0].message.content;
    console.log("✅ Texte corrigé!");
    
    res.json({ result });
    
  } catch (error) {
    console.error("❌ Erreur:", error.message);
    res.status(500).json({ error: error.message });
  }
});

app.listen(5000, () => {
  console.log("🚀 Serveur sur http://localhost:5000");
  console.log("⚡ Utilise Groq (Llama 3.1) - GRATUIT");
});


