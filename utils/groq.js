import "dotenv/config";
import Groq from "groq-sdk";

const groq = new Groq({
    apiKey : process.env.GROQ_API_KEY,
});

const getResponse = async(message) => {
  if(!message || !message.trim()){
    throw new Error("message is required");
  }

  try{
    const response = await groq.chat.completions.create({
        model: "openai/gpt-oss-120b",
        messages: [
            {
                role: "user",
                content: message,
            },
        ],
        stream: true,
    });
    // const generatedText = response.choices?.[0]?.message?.content;
    // if(!generatedText){
    //     throw new Error("Groq did not return any text");
    // }
    return response;
  } catch (error) {
    console.error("Error fetching Groq response:", error.message);
    throw error;
}
};

export default getResponse;