const OpenAI = require("openai")
require('dotenv').config()

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
})

async function main() {
  const completion = await openai.chat.completions.create({
    model: "openai/gpt-oss-120b:free",
    messages: [
      { role: "user", content: "How are you?" }
    ],
  })

  console.log(completion.choices[0].message)
}

const analyzeGoal = async()=>{
    const goal = "learn python."
    const duration = "7"

    const prompt = `Analyze the following goal and provide a detailed plan to achieve it within ${duration} days:\n\nGoal: ${goal}\n\nPlan:`

    try{
        const completion = await openai.chat.completions.create({
        model: "openai/gpt-oss-120b:free",
        messages: [
            { role: "system", content: "You are an expert personal productivity coach and learning strategist. create actionable structured plans.", },
            { role: "user", content: prompt }
         ],
        temperature: 0.7,
        })

       console.log(completion.choices[0].message.content)
    }catch(error){
        console.error("Error analyzing goal:", error)
    }
}

analyzeGoal()