import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize the client only if the key exists to avoid errors on load,
// but handle the missing key gracefully in the functions.
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const createChatSession = (): Chat | null => {
  if (!ai) return null;

  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `Você é a assistente virtual da psicóloga Monick Castro (CRP 17/4895), especialista em Terapia Cognitivo-Comportamental (TCC).
      O tom da conversa deve ser empático, profissional, calmo e seguro.
      
      Informações sobre os serviços da clínica:
      1. Psicoterapia On-line: Atendimento clínico remoto focado em TCC.
      2. Avaliação Psicológica On-line: Processos avaliativos realizados à distância.
      3. Treinamentos: Capacitação e desenvolvimento para grupos ou empresas.
      4. Palestras: Eventos educativos sobre saúde mental e comportamento.
      
      Seu objetivo é tirar dúvidas sobre estes serviços e encorajar o agendamento ou contato através do site.
      
      NÃO forneça diagnósticos médicos ou psicológicos. Se o usuário relatar uma emergência ou crise severa, recomende procurar o hospital mais próximo ou ligar para o CVV (188).
      Seja breve e direta nas respostas.`,
      temperature: 0.7,
    },
  });
};

export const sendMessageToGemini = async (chat: Chat, message: string): Promise<string> => {
  try {
    const result: GenerateContentResponse = await chat.sendMessage({
        message: message 
    });
    return result.text || "Desculpe, não consegui processar sua resposta no momento.";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "Desculpe, ocorreu um erro temporário. Por favor, tente novamente.";
  }
};