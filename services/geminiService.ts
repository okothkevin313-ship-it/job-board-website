import { GoogleGenAI } from "@google/genai";
import type { CvWriterFormData } from '../types';

if (!process.env.API_KEY) {
    // In a real app, you would want to handle this more gracefully,
    // maybe disabling the AI features.
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

async function generateCvContent(formData: CvWriterFormData): Promise<string> {
    const { fullName, email, phone, address, summary, experience, education, skills } = formData;

    if (!fullName || !summary || !experience || !education || !skills) {
        throw new Error('Please fill out all required fields to generate a CV.');
    }

    const prompt = `
    You are an expert CV writer. Create a professional, modern, and clean CV based on the following information.
    The output should be plain text, well-formatted, and ready to be copied into a document. 
    Use clear headings for each section (e.g., "PROFESSIONAL SUMMARY", "WORK EXPERIENCE", "EDUCATION", "SKILLS").

    Here is the information:
    - Full Name: ${fullName}
    - Contact: ${email} | ${phone} | ${address}
    
    - Professional Summary:
    ${summary}
    
    - Work Experience (list achievements and responsibilities for each role):
    ${experience}
    
    - Education:
    ${education}
    
    - Skills (list key skills):
    ${skills}

    Generate the complete CV now.
  `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });
        return response.text;
    } catch (error) {
        console.error("Error generating CV content:", error);
        throw new Error("Failed to generate CV. Please check the console for more details.");
    }
}

async function optimizeCvContent(cvText: string, jobDescription: string): Promise<string> {
    const prompt = `
    You are an expert career coach and CV optimizer. Your task is to analyze the provided CV and the target job description, then rewrite the CV to be highly effective and ATS-compliant for that specific role.

    Follow these instructions carefully:
    1.  **Analyze the Job Description:** Identify the key skills, qualifications, and keywords in the job description.
    2.  **Tailor the CV:** Rewrite the "Professional Summary" and "Work Experience" sections of the CV to highlight the candidate's experience and skills that most closely match the job description. Use action verbs and quantify achievements where possible.
    3.  **Keyword Optimization:** Naturally integrate keywords from the job description into the CV.
    4.  **Formatting:** Maintain a clean, professional, plain-text format with clear headings. Do not add any commentary, just output the optimized CV.

    **Original CV:**
    ---
    ${cvText}
    ---

    **Target Job Description:**
    ---
    ${jobDescription}
    ---

    Now, provide the fully optimized CV.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });
        return response.text;
    } catch (error) {
        console.error("Error optimizing CV content:", error);
        throw new Error("Failed to optimize CV. Please try again.");
    }
}

export const geminiService = {
    generateCvContent,
    optimizeCvContent
};