import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

interface GenerateImagePayload {
  brand: string;
  model: string;
  edition?: string;
  year: number;
  bodyType: string;
  exteriorColor: string;
  interiorColor?: string;
  angle: 'hero-front' | 'rear-profile' | 'interior-cockpit' | 'wheel-detail' | 'sunset-motion';
  environment?: 'showroom' | 'studio' | 'coastal' | 'sunset' | 'urban-night';
  customPrompt?: string;
  aspectRatio?: '16:9' | '4:3' | '1:1' | '9:16';
  quality?: 'standard' | 'high';
}

const ANGLE_DESCRIPTIONS: Record<string, string> = {
  'hero-front': 'Front three-quarter dynamic beauty shot, parked with wheels turned slightly, dramatic reflections across the metallic body panels, headlights illuminated with subtle sharp LED signature glow',
  'rear-profile': 'Aggressive rear three-quarter view highlighting wide muscular rear arches, dual/quad exhaust tips, active carbon-fiber aerodynamic diffuser, and illuminated LED tail lights in low-key automotive lighting',
  'interior-cockpit': 'Driver-centric luxury cockpit viewpoint looking at the Alcantara and leather-trimmed steering wheel, digital instrument cluster glowing softly, illuminated carbon-fiber center console, and contrast-stitched sport seats',
  'wheel-detail': 'Extreme macro detail shot focused on the lightweight forged alloy wheel, massive cross-drilled ceramic brake rotor, and vibrant painted performance brake caliper with crisp typography',
  'sunset-motion': 'High-speed panning motion tracking shot along a scenic Algerian Mediterranean coastal highway at golden hour sunset, authentic motion blur on background with sharp crisp vehicle in foreground',
};

const ENVIRONMENT_DESCRIPTIONS: Record<string, string> = {
  'showroom': 'Inside a prestigious, minimalist high-end automotive showroom with polished dark slate epoxy floors, architectural ceiling softbox lighting grids, and deep charcoal ambient shadows',
  'studio': 'Inside a world-class automotive photography studio with infinite dark cyclorama background, precision rim lighting sculpting the vehicle body contours, and razor-sharp reflections',
  'coastal': 'Perched above the Algerian coastal cliffs overlooking the Mediterranean Sea at dusk, serene deep blue waters and warm horizon twilight glow',
  'sunset': 'Open asphalt plateau during late golden hour with warm amber lighting reflecting across the metallic paintwork and subtle dusk sky gradient',
  'urban-night': 'Exclusive architectural district at night, subtle architectural uplighting, dark wet pavement reflections, moody cinematic automotive editorial mood',
};

export async function POST(req: NextRequest) {
  try {
    const payload = (await req.json()) as GenerateImagePayload;

    const {
      brand,
      model,
      edition,
      year,
      bodyType,
      exteriorColor,
      interiorColor,
      angle = 'hero-front',
      environment = 'showroom',
      customPrompt,
      aspectRatio = '16:9',
      quality = 'standard',
    } = payload;

    if (!brand || !model) {
      return NextResponse.json(
        { error: 'Vehicle brand and model are required for image generation.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error: 'GEMINI_API_KEY is not configured in the environment. Please add your key in the Settings > Secrets panel.',
          apiKeyMissing: true,
        },
        { status: 503 }
      );
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const angleText = ANGLE_DESCRIPTIONS[angle] || ANGLE_DESCRIPTIONS['hero-front'];
    const envText = ENVIRONMENT_DESCRIPTIONS[environment] || ENVIRONMENT_DESCRIPTIONS['showroom'];
    const editionText = edition ? ` (${edition})` : '';
    const interiorText = interiorColor ? `, interior featuring ${interiorColor}` : '';

    // Nano Banana strict vehicle identity prompt
    const basePrompt = `Masterpiece commercial automotive photography of an authentic, pristine ${year} ${brand} ${model}${editionText} ${bodyType}. Exterior paint finish is genuine ${exteriorColor}${interiorText}. ${angleText}. Setting: ${envText}. Shot on Hasselblad H6D-100c medium format camera with 50mm f/1.8 lens, pristine raytraced reflections, authentic manufacturer badges and proportions, ultra-detailed textures, volumetric atmospheric lighting, 8k resolution editorial prestige. Zero distortions, authentic real-world car design.`;

    const finalPrompt = customPrompt ? `${customPrompt}. Strict vehicle identity: ${year} ${brand} ${model} in ${exteriorColor}.` : basePrompt;

    const selectedModel = quality === 'high' ? 'gemini-3.1-flash-image' : 'gemini-3.1-flash-lite-image';

    // Nano Banana config
    // Note: only include imageSize for gemini-3.1-flash-image
    const imageConfig: { aspectRatio: '16:9' | '4:3' | '1:1' | '9:16'; imageSize?: '1K' | '2K' | '4K' | '512px' } = {
      aspectRatio: aspectRatio as '16:9' | '4:3' | '1:1' | '9:16',
    };

    if (selectedModel === 'gemini-3.1-flash-image') {
      imageConfig.imageSize = '1K';
    }

    const response = await ai.models.generateContent({
      model: selectedModel,
      contents: {
        parts: [
          {
            text: finalPrompt,
          },
        ],
      },
      config: {
        imageConfig,
      },
    });

    let imageUrl: string | null = null;
    let fallbackText: string = '';

    const candidates = response.candidates;
    if (candidates && candidates[0]?.content?.parts) {
      for (const part of candidates[0].content.parts) {
        if (part.inlineData?.data) {
          const mimeType = part.inlineData.mimeType || 'image/png';
          imageUrl = `data:${mimeType};base64,${part.inlineData.data}`;
          break;
        } else if (part.text) {
          fallbackText += part.text;
        }
      }
    }

    if (!imageUrl) {
      return NextResponse.json(
        {
          error: 'The AI model generated a text response instead of an image.',
          details: fallbackText || 'No image binary payload returned from Nano Banana model.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      imageUrl,
      prompt: finalPrompt,
      vehicleId: `${brand.toLowerCase()}-${model.toLowerCase()}`.replace(/\s+/g, '-'),
      angle,
      aspectRatio,
      modelUsed: selectedModel,
      createdAt: new Date().toISOString(),
    });
  } catch (error: unknown) {
    const err = error as Error;
    return NextResponse.json(
      {
        error: 'Failed to generate vehicle image with Nano Banana system.',
        message: err?.message || 'Unknown generation error.',
      },
      { status: 500 }
    );
  }
}
