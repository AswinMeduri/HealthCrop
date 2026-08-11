// Gemini AI Crop Disease Analysis API
app.post("/api/analyze-crop", async (req, res) => {
  try {
    const { imageBase64, cropType, location, language } = req.body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "Gemini API key is missing on server" });
    }

    const ai = new GoogleGenAI({ apiKey });
    const model = ai.getGenerativeModel({ model: "gemini-2.5-flash" });

    const imagePart = {
      inlineData: {
        data: imageBase64.replace(/^data:image\/\w+;base64,/, ""),
        mimeType: "image/jpeg",
      },
    };

    const prompt = `You are HealthCrop, an expert AI plant pathologist and agricultural scientist. Analyze this crop leaf photo for crop: ${cropType || "general crop"} located in ${location || "India"}. Provide output in JSON format matching the diagnosis schema in language: ${language}.`;

    const result = await model.generateContent([prompt, imagePart]);
    const responseText = result.response.text();
    
    // Parse JSON and return advisory response...
  } catch (error) {
    res.status(500).json({ error: "Failed to analyze image" });
  }
});