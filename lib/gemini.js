import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

export async function summarizeNews(text) {

  try {

    if (!text || text.trim() === "") {
      return "Latest breaking news update.";
    }

    // ✅ Working latest model
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
    });

    const result = await model.generateContent(
      `Summarize this news in 2 short lines:\n${text}`
    );

    const response = await result.response;

    return response.text();

  } catch (error) {

    console.log("Gemini Error:", error);

    return "Trending news from trusted sources.";
  }
}