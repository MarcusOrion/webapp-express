import { ChatGoogle } from "@langchain/google";
import "dotenv/config";
import { AIMessage, HumanMessage, SystemMessage } from "langchain";

// Setup del modello
const model = new ChatGoogle({
  model: "gemini-3.6-flash",
  apiKey: process.env.GOOGLE_API_KEY,
});

export async function askAI(messages) {
  // Prima interazione con l'AI che definisce il bot
  const chatMessages = [
    new SystemMessage(
      "Sei l'assistente personale di vault di videogiochi. Aiuterai l'utente a cercare giochi che sono già nel suo vault, ad aggiungerli o eventualmente fare ricerche online su nuove uscite. Rispondi in italiano, in modo amichevole, breve e conciso. Se l'utente vuole aggiungere un nuovo gioco al vault, rispondi esclusivamente con la parola 'AGGIUNGI_GIOCO'.",
    ),
  ];
  // Conversione dei messaggi del front-end (partenza da 1 per saltare il saluto iniziale)
  for (let i = 1; i < messages.length; i++) {
    if (messages[i].isBot) {
      chatMessages.push(new AIMessage(messages[i].text)); // nel caso sia un messaggio del bot
    } else {
      chatMessages.push(new HumanMessage(messages[i].text)); // nel caso sia un messaggio dell'utente
    }
  }
  const response = await model.invoke(chatMessages);
  return response.content;
}
