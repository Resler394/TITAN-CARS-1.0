import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

interface PromptPayload {
  brand: string;
  model: string;
  year: number;
  edition?: string;
  exteriorColor: string;
  interiorColor?: string;
  bodyType: string;
  theme: 'cinematic-studio' | 'night-algiers' | 'track-day' | 'coastal-cliff' | 'minimalist-dark';
  cameraAngle: string;
}

export async function POST(req: NextRequest) {
  try {
    const payload = (await req.json()) as PromptPayload;
    const { brand, model, year, edition, exteriorColor, interiorColor, bodyType, theme, cameraAngle } = payload;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Fallback prompt generation without calling Gemini if key not present
      const generated = `Ultra-photorealistic 8k automotive photoshoot of a ${year} ${brand} ${model}${edition ? ` ${edition}` : ''} in ${exteriorColor}. ${cameraAngle} angle with dramatic rim lighting, reflection of dark showroom floor, Hasselblad 100MP clarity, zero digital artifacts.`;
      return NextResponse.json({ prompt: generated });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const systemPrompt = `You are a master automotive photographer and CGI lighting director specializing in luxury supercars (Porsche, Ferrari, Mercedes-AMG, BMW M, Range Rover).
Generate a concise, highly effective visual image generation prompt (under 90 words) tailored for Nano Banana / Gemini Flash Image model.
The prompt MUST strictly preserve the exact vehicle identity (${year} ${brand} ${model} in ${exteriorColor}${edition ? `, edition ${edition}` : ''}).
Describe exact lighting, camera lens, reflections, showroom mood, and materials (carbon fiber, drilled brake discs, gloss lacquer) without generic hype words.
Output ONLY the raw prompt string, nothing else.`;

    const userPrompt = `Vehicle: ${year} ${brand} ${model} ${edition || ''} (${bodyType})
Color: ${exteriorColor} exterior, ${interiorColor || 'black'} interior
Atmospheric Theme: ${theme}
Camera Perspective: ${cameraAngle}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
      },
    });

    const promptText = response.text?.trim() || '';

    return NextResponse.json({
      prompt: promptText,
    });
  } catch (error: unknown) {
    const err = error as Error;
    return NextResponse.json(
      {
        error: 'Failed to generate prompt',
        message: err?.message || 'Error occurred',
      },
      { status: 500 }
    );
  }
}
