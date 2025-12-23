import OpenAI from "openai";

export default async function handler(req, res) {
  try {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const { q } = req.body;

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: q,
    });

    res.status(200).json({
      reply: response.output[0].content[0].text,
    });
  } catch (error) {
    res.status(500).json({
      reply: "Error: " + error.message,
    });
  }
}
