
import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const MODEL = "gemini-3.5-flash-lite";
const MAX_CODE_LENGTH = 20000;

const SUPPORTED_LANGUAGES = [
  "python",
  "javascript",
  "java",
  "cpp",
];

export async function POST(request: NextRequest) {
  try {
    // Parse and validate the request body
    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request. Please provide valid JSON." },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Invalid request body." },
        { status: 400 }
      );
    }

    const { code, language } = body;

    // Validate code input
    if (typeof code !== "string" || !code.trim()) {
      return NextResponse.json(
        { error: "Please provide code to review." },
        { status: 400 }
      );
    }

    // Validate code length
    if (code.length > MAX_CODE_LENGTH) {
      return NextResponse.json(
        {
          error:
            "Code is too long. Maximum allowed length is 20,000 characters.",
        },
        { status: 413 }
      );
    }

    // Validate programming language
    if (
      typeof language !== "string" ||
      !SUPPORTED_LANGUAGES.includes(language)
    ) {
      return NextResponse.json(
        { error: "Unsupported programming language." },
        { status: 400 }
      );
    }

    // Check server-side API key
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is not configured on the server." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
You are NovaCode AI, an expert code reviewer.

Review the following ${language} code carefully.

CODE:
\`\`\`${language}
${code}
\`\`\`

Return ONLY valid JSON using this exact structure:

{
  "summary": "A short overall review",
  "score": 85,
  "issues": [
    {
      "severity": "high",
      "title": "Issue title",
      "line": 5,
      "description": "Explain the issue in beginner-friendly language.",
      "suggestion": "Explain how to fix it."
    }
  ],
  "strengths": ["A positive observation"],
  "improvedCode": "The complete improved code",
  "complexity": {
    "time": "O(n)",
    "space": "O(1)",
    "explanation": "Brief explanation of the complexity."
  }
}

Rules:
- Score must be an integer between 0 and 100.
- Severity must be high, medium, or low.
- Use actual line numbers from the submitted code.
- Do not invent issues.
- If no issues are found, return an empty issues array.
- Preserve the original program's intended behaviour.
- Explain findings clearly for students and beginners.
- If complexity cannot be determined confidently, say so.
- Return valid JSON only, without Markdown fences.
`;

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.2,
      },
    });

    const resultText = response.text;

    if (!resultText) {
      throw new Error("The AI returned an empty response.");
    }

    const review = JSON.parse(resultText);

    return NextResponse.json({
      success: true,
      review,
    });

  } catch (error) {
    console.error("NovaCode AI review error:", error);

    return NextResponse.json(
      {
        error:
          "Unable to review your code right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
