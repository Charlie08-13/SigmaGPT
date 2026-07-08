import "dotenv/config";

const getOpenAIAPIResponse = async (message) => {
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "user",
            content: message,
          },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.log("OpenAI Error:", data);
      return "AI service temporarily unavailable.";
    }

    return data.choices?.[0]?.message?.content || "No response received.";

  } catch (err) {
    console.log("Fetch Error:", err);
    return "Server error while contacting AI.";
  }
};

export default getOpenAIAPIResponse;
