require("dotenv").config();
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});

// Using the exact models that support the new @google/genai API
const MODEL_CANDIDATES = (process.env.GEMINI_MODEL || "gemini-2.5-flash,gemini-2.0-flash,gemini-1.5-flash")
  .split(",")
  .map((model) => model.trim())
  .filter(Boolean);

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
  try {
    const prompt = `
      You are an elite technical interviewer and career coach. 
      Analyze the following inputs thoroughly to generate a comprehensive, highly accurate Interview Report in JSON format.
      
      Job Description:
      ${jobDescription || "Not provided"}
      
      Candidate Resume:
      ${resume || "Not provided"}
      
      Candidate Self Description:
      ${selfDescription || "Not provided"}

      STRICT JSON STRUCTURE REQUIRED:
      {
        "matchScore": 85,
        "technicalQuestions": [
          { "question": "string", "intention": "string", "answer": "string" }
        ],
        "behavioralQuestions": [
          { "question": "string", "intention": "string", "answer": "string" }
        ],
        "skillGap": {
          "matchedSkills": ["string"],
          "missingSkills": ["string"],
          "readinessScore": 85
        },
        "preparationPlan": [
          { "day": 1, "focus": "string", "tasks": ["string"] }
        ]
      }
    `;

    // Bypass buggy SDKs completely by using direct REST API fetch
    const apiKey = process.env.GOOGLE_GENAI_API_KEY;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
    
    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
                responseMimeType: "application/json"
            }
        })
    });

    if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`Gemini API Error (${response.status}): ${errorData}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!text) {
      throw new Error("Empty response from Gemini REST API");
    }

    // Clean up possible markdown code blocks around JSON
    const cleanJsonString = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanJsonString);

  } catch (error) {
    console.error("Gemini API Error inside generateInterviewReport:", error.message);
    throw error;
  }
}

module.exports = generateInterviewReport;
