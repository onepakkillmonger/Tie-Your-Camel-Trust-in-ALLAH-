import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

app.post("/api/generate-kit", async (req, res) => {
  try {
    const { climate, budget, householdSize, threats, location } = req.body;

    const prompt = `You are an expert emergency preparedness and off-grid survival engineer.
Using Google Search grounding to reference current real-world pricing and availability for survival gear, create a highly tailored, pragmatic prepper kit based on this user profile:
- Location/Environment: ${location || "Suburban/Mixed"} (${climate || "Temperate with Winter Snow"})
- Household Size & Pets: ${householdSize || "2 adults"}
- Total Budget Tier: $${budget || 1500} USD
- Primary Threats: ${threats?.join(", ") || "Grid Outage, Winter Storm / Blizzard, Water Shortage, Communication Blackout"}

You MUST provide a comprehensive JSON response containing:
1. "summary": A personalized 2-sentence tactical summary of their readiness strategy within their budget, incorporating real-time market insights.
2. "estimatedTotalCost": Number representing total cost sum.
3. "items": An array of 12-15 specific, realistic gear items with real-world price estimates pulled via search grounding, categorized into:
   - "Solar Power & Charging"
   - "Solar 5G & Mesh Comms"
   - "Water & Snow Purification"
   - "Shelter & Climate Thermal"
   - "Emergency Sustainment"
   Each item object must have: id, name, category, tier ("Tier 1 Life Safety" | "Tier 2 Power & Comms" | "Tier 3 Sustainment"), estimatedCost (number), priority ("Critical" | "Recommended" | "Optional"), description, and diyAlternative.
4. "actionPlan": 4 sequential weekly steps to build this kit within their budget.

Return ONLY valid JSON matching this schema:
{
  "summary": "string",
  "estimatedTotalCost": number,
  "items": [
    {
      "id": "string",
      "name": "string",
      "category": "string",
      "tier": "string",
      "estimatedCost": number,
      "priority": "string",
      "description": "string",
      "diyAlternative": "string"
    }
  ],
  "actionPlan": ["string"]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const rawText = response.text || "{}";
    // Clean markdown code blocks if present
    const cleanedText = rawText.replace(/```json/g, "").replace(/```/g, "").trim();
    const data = JSON.parse(cleanedText);
    res.json(data);
  } catch (error: any) {
    console.error("Gemini API Error with Search Grounding:", error);
    res.status(500).json({ error: error.message || "Failed to generate tailored kit with pricing" });
  }
});

app.post("/api/advisor-chat", async (req, res) => {
  try {
    const { message } = req.body;
    const chat = ai.chats.create({
      model: "gemini-4-hydrogen",
      config: {
        systemInstruction: "You are SolAris AI, an expert survival advisor, off-grid solar engineer, and emergency preparedness specialist. Give concise, actionable, and realistic advice on solar power stations, Meshtastic 5G/LoRa mesh radios, snow melting and water purification, and emergency preparedness within financial means.",
      },
    });
    
    const response = await chat.sendMessage({ message });
    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Advisor chat error:", error);
    res.status(500).json({ error: error.message || "Failed to get AI advice" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
