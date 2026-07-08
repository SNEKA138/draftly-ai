const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

/**
 * Sends a prompt to Gemini and returns the raw text response.
 * Centralizing this here means every route (generate, improve, tone, meeting notes,
 * assistant chat) shares one configured client and one error-handling path.
 */
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Gemini returns 503 when the model is temporarily overloaded on Google's side.
// This is transient, so a few retries with exponential backoff usually succeeds
// without the user ever seeing an error.
const isRetryableError = (err) => {
  const status = err?.status || err?.response?.status;
  return status === 503 || status === 429;
};

const runPrompt = async (prompt, { temperature = 0.7, maxRetries = 3 } = {}) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error(
      "GEMINI_API_KEY is not set. Add it to backend/.env to enable AI generation."
    );
  }

  const model = genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
    generationConfig: { temperature },
  });

  let lastError;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (err) {
      lastError = err;
      if (!isRetryableError(err) || attempt === maxRetries) {
        break;
      }
      // Exponential backoff: 1s, 2s, 4s, ...
      await sleep(1000 * 2 ** attempt);
    }
  }

  if (isRetryableError(lastError)) {
    throw new Error(
      "Gemini is currently experiencing high demand. Please try again in a moment."
    );
  }
  throw lastError;
};

/**
 * Asks Gemini to return strict JSON and parses it, stripping any markdown
 * code fences the model may add despite instructions.
 */
const runJsonPrompt = async (prompt, options) => {
  const raw = await runPrompt(
    `${prompt}\n\nRespond with ONLY valid JSON. No markdown, no code fences, no commentary.`,
    options
  );
  const cleaned = raw.replace(/```json/g, "").replace(/```/g, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch (err) {
    throw new Error("AI response could not be parsed as JSON");
  }
};

module.exports = { runPrompt, runJsonPrompt };
