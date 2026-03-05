const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Analyzes an image using Gemini Vision API.
 * @param {string} imageBase64 - The base64-encoded image string.
 * @param {string} mimeType - The MIME type of the image (e.g., "image/jpeg").
 * @returns {Promise<string>} - The explanation text from Gemini.
 */
async function analyzeImage(imageBase64, mimeType = "image/jpeg") {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `You are a friendly teacher explaining things to a young child (age 6-10).

Look at this image and:
1. Identify the main object in the image.
2. Explain what it is in simple, easy-to-understand language.
3. Tell where it is commonly used.
4. Share one fun and interesting fact about it.

Keep your response short (3-5 sentences), warm, and engaging. Do not use bullet points or numbering — write it as a natural, friendly paragraph.`;

    const imagePart = {
      inlineData: {
        data: imageBase64,
        mimeType: mimeType,
      },
    };

    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    const text = response.text();

    if (!text) {
      throw new Error("Empty response received from Gemini API.");
    }

    return text;
  } catch (error) {
    console.error("Gemini API Error:", error.message);
    throw new Error("Failed to analyze image with Gemini API: " + error.message);
  }
}

module.exports = { analyzeImage };
