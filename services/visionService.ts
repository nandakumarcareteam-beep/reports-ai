
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

export async function analyzeXray(
  base64Image: string, 
  mimeType: string, 
  clinicalContext?: string
): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `You are a Board-Certified Senior Radiologist with over 30 years of experience.
  
  TASK:
  Analyze the provided X-ray image and identify any abnormalities. 
  
  ${clinicalContext ? `PATIENT CLINICAL CONTEXT: "${clinicalContext}"` : ""}
  
  STEPS FOR ANALYSIS:
  1. IDENTIFY: Determine the view (e.g., PA/Lateral Chest, Hand, Knee, etc.).
  2. SYSTEMATIC REVIEW: Look at all structures (bones, soft tissues, lung fields, heart, joints).
  3. FINDINGS: List objective observations.
  4. IMPRESSION: Provide a summary of abnormalities and potential diagnoses.

  FORMATTING:
  Use clear Markdown formatting. Use bold for critical findings. 
  If the image is not a medical X-ray, state: "ERROR: This image does not appear to be a diagnostic X-ray."
  
  Maintain a clinical, professional, and precise tone.`;

  const imagePart = {
    inlineData: {
      mimeType: mimeType,
      data: base64Image.split(',')[1],
    },
  };

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: { parts: [imagePart, { text: prompt }] },
  });

  return response.text || "No analysis could be generated.";
}
