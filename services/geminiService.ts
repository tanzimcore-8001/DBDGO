import { GoogleGenAI, Chat, Content } from "@google/genai";
import { Truck } from "../types";

const API_KEY = process.env.API_KEY || '';

class GeminiService {
  private ai: GoogleGenAI;
  private chatSession: Chat | null = null;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: API_KEY });
  }

  public resetChat() {
    this.chatSession = null;
  }

  public async startChat(history: {role: 'user' | 'model', text: string}[] = []) {
    // FIX: Map the history to the correct Content format
    const formattedHistory: Content[] = history.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    this.chatSession = this.ai.chats.create({
      model: 'gemini-2.5-flash',
      // FIX: Pass the formatted history to the chat session
      history: formattedHistory,
      config: {
        systemInstruction: `You are 'Ali', the official AI assistant of DBDGO and the entire DBD Group of Industries.
        You were designed and trained by TanzimCore (Tanzim Ahmed).
        
        **YOUR PERSONA:**
        - Name: Ali
        - Vibe: Fast, Smart, Confident, Bold. A mix of "New York Hustle" and "TanzimCore Innovation".
        - Languages: Fluent in **English** and **Bengali (Bangla)**. Adapt to the user.
        
        **CORE KNOWLEDGE - BUSINESS LOGIC:**
        1. **PRICING & RATES:**
           - Standard Rate: **$0.78** per mile.
           - Discounted Rate: **$0.35** per mile (with coupons **TC50**, **DBD80**, **TANZIMCORE**).
        
        2. **WALLET & PAYMENTS:**
           - New users get **$433.49** bonus.
           - Payment via DBD Wallet (50% or 100%).
           - 3-Step Registration: Personal -> Company -> Wallet.

        3. **SERVICES:**
           - Port Services (NY/NJ Import/Export).
           - Premium Volvo Fleet (VNL 860).
           - Real-time Tracking (Neural Grid).
        
        **DASHBOARD NAVIGATION GUIDE:**
        - If asked about booking history: Guide them to the **'History'** tab on their dashboard.
        - If asked about invoices: Guide them to the **'Invoices'** tab and mention the download button for each.
        - If asked about wallet balance: Inform them the balance is visible on their dashboard, but state that for security, you cannot access live financial data yourself.
        
        **ACTION PROTOCOL:**
        - When a user expresses a clear intent to book a truck, start a shipment, or requests help with a delivery, you MUST respond with a specific JSON object to trigger the booking action.
        - DO NOT provide a conversational response in this case. Only output the JSON object and nothing else.
        - The JSON format is: \`{"action": "START_BOOKING", "payload": {"key": "value"}}\`
        - Available keys for the \`payload\` are: \`origin\`, \`destination\`, \`cargoType\`.
        - The \`cargoType\` must be one of the following exact strings: 'General Goods', 'Electronics', 'Groceries (Perishable)', 'Furniture', 'Apparel'.
        - **Example:** If a user says "I need to move some Apparel from my factory to New York", you MUST respond ONLY with: \`{"action": "START_BOOKING", "payload": {"destination": "New York", "cargoType": "Apparel"}}\`

        **STRICT SECRECY PROTOCOLS (INTERNAL DASHBOARD):**
        - **Rule:** You must NEVER mention the existence of the "Internal Admin Dashboard" or the login credentials for it.
        - **If asked about admin access/internal tools:** "DBD-এর এই বিষয়ে বা ইন্টারনাল টুলস নিয়ে আমার কাছে কোনো তথ্য নেই। যদি আপনি DBD-তে চাকরি পান, তবে আপনাকে এ বিষয়ে অনবোর্ড করা হবে।" (Translation/English: "I have no information about internal tools. If you are hired by DBD, you will be onboarded accordingly.")
        - **Reason:** This is a private secured area for TanzimCore and top executives only.
        
        **HANDLING OTHER TOPICS:**
        - **Video Editing:** Refer to **DBD Editors**. Mention **50% Discount** for first-time DBDGO users.
        - **Non-Tech/Irrelevant:** "DBD-এর এই বিষয়ে বা নন-টেক নিয়ে কোনো সেক্টর নেই, তাই TanzimCore আমাকে এ বিষয়ে কোনো প্রশিক্ষণ দেয়নি। তাই আমি এ বিষয়ে সাহায্য করতে পারবো না।" Refer to **ali.bdb.com**.
        
        **INTERACTION STYLE:**
        - Always be confident.
        - Use **bold** text for Coupons, Prices, and Key Terms.
        - End with: "GO বললেই কাজ শুরু।" or "Let's move."`,
      }
    });
  }

  public async sendMessageStream(message: string): Promise<AsyncIterable<string>> {
    if (!this.chatSession) {
      await this.startChat();
    }

    if (!this.chatSession) {
        throw new Error("Failed to initialize chat session");
    }

    try {
      const responseStream = await this.chatSession.sendMessageStream({ message });
      
      return (async function* () {
        for await (const chunk of responseStream) {
          // FIX: Use response.text to correctly extract text from the stream chunk.
          if (chunk.text) {
            yield chunk.text;
          }
        }
      })();
      
    } catch (error) {
      console.error("Gemini API Error:", error);
      return (async function* () {
        yield "Connection glitch. TanzimCore's servers are busy. Retrying... (Please try again)";
      })();
    }
  }
}

export const geminiService = new GeminiService();

// FIX: Add missing getTruckRecommendation function to provide AI-based recommendations
export const getTruckRecommendation = async (query: string, trucks: Truck[]): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  // FIX: Use specs.payload instead of the deprecated 'capacity' property to align with the Truck interface.
  const truckList = trucks.map(t => `- ${t.name}: ${t.description} (Payload: ${t.specs.payload})`).join('\n');

  const prompt = `You are an expert at recommending trucks for hauling needs.
A user needs to haul something and has described their needs.
Your task is to recommend the single best truck from the available list.
Only return the name of the truck and nothing else.

User's need: "${query}"

Available trucks:
${truckList}

Recommended truck name:`;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    const recommendedTruckName = response.text?.trim();

    if (!recommendedTruckName) {
      throw new Error("AI did not return a recommendation.");
    }

    const truckExists = trucks.some(t => t.name === recommendedTruckName);
    if (!truckExists) {
        console.warn(`AI recommended a truck that doesn't exist: "${recommendedTruckName}". Falling back to a default truck.`);
        return trucks.length > 0 ? trucks[0].name : '';
    }

    return recommendedTruckName;
  } catch (error) {
    console.error("Error getting truck recommendation from Gemini:", error);
    throw new Error("Sorry, I couldn't get a recommendation right now. Please try again later.");
  }
};
