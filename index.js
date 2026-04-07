require('dotenv').config();
const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: 'https://openrouter.ai/api/v1',
});

async function main() {
  const prompt = process.argv.slice(2).join(' ') || 'Hello from GitReverse using a Google model!';
  try {
    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.5-flash',
      messages: [{ role: 'user', content: prompt }],
    });
    console.log(completion.choices[0].message.content);
  } catch (err) {
    console.error('Error:', err.message);
  }
}

main();
