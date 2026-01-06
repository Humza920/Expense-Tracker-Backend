const OpenAI = require("openai")
const dotenv = require("dotenv");
dotenv.config();

const openai = new OpenAI({ apiKey: process.env.OPEN_API_KEY });

const getAISuggestion = async (req, res) => {
  try {
    const { totalBalance, totalIncome, totalExpense } = req.body;
    const prompt = `
Tum aik AI Financial Advisor ho.
User ki financial summary ye hai:
- Total Income: ${totalIncome}
- Total Expense: ${totalExpense}
- Total Balance: ${totalBalance}


Roman Urdu me jawab do aur output ko *sirf JSON object* ki form me return karo.
Har section me 3-4 short aur practical tips do.
Structure bilkul aise hona chahiye:

{
  "balanceTips": ["tip1", "tip2", "tip3"],
  "expenseManagement": ["tip1", "tip2", "tip3"],
  "incomeOptimization": ["tip1", "tip2", "tip3"],
  "quickWins": ["tip1", "tip2", "tip3"]
}

Sirf JSON object return karo, koi explanation ya text nahi likhna.
`;


    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
    });

    // Clean & parse JSON output
    let aiText = response.choices[0].message.content;
    aiText = aiText.trim();

    // Try parsing the AI JSON response
    let aiData;
    try {
      aiData = JSON.parse(aiText);
    } catch {
      // If AI adds extra characters, try cleanup
      aiText = aiText.replace(/json|/g, "");
      aiData = JSON.parse(aiText);
    }

    res.json({ success: true, suggestions: aiData });
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ success: false, message: "AI error", error });
  }
};

module.exports = getAISuggestion;