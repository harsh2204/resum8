import { NextRequest, NextResponse } from "next/server";

interface AnalysisRequest {
  resumeText: string;
}

export async function POST(request: NextRequest) {
  try {
    const { resumeText }: AnalysisRequest = await request.json();

    if (!resumeText || resumeText.trim().length === 0) {
      return NextResponse.json(
        { error: "Resume text is required" },
        { status: 400 }
      );
    }

    const xaiApiKey = process.env.XAI_API_KEY;
    if (!xaiApiKey) {
      return NextResponse.json(
        { error: "XAI API key not configured" },
        { status: 500 }
      );
    }

    const prompt = `Analyze the following resume and provide:
1. Top 3-5 role suggestions with match scores (0-100) and reasoning
2. Specific resume improvements categorized by priority (high/medium/low)
3. 5-10 relevant companies with job postings that match the candidate's profile

Resume text:
${resumeText}

Return a JSON object with this exact structure:
{
  "roles": [
    {
      "title": "Role Title",
      "matchScore": 85,
      "reasoning": "Why this role matches"
    }
  ],
  "improvements": [
    {
      "category": "Category Name",
      "suggestion": "Specific improvement suggestion",
      "priority": "high|medium|low"
    }
  ],
  "companies": [
    {
      "name": "Company Name",
      "url": "https://company.com/careers or job posting URL",
      "role": "Specific role title",
      "matchReason": "Why this company/role matches"
    }
  ]
}`;

    const response = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${xaiApiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4-fast-non-reasoning",
        messages: [
          {
            role: "system",
            content:
              "You are an expert career counselor and resume reviewer. Provide detailed, actionable feedback.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        response_format: { type: "json_object" },
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("XAI API error:", errorData);
      return NextResponse.json(
        { error: "Failed to analyze resume" },
        { status: 500 }
      );
    }

    const data = await response.json();
    const analysisText = data.choices[0]?.message?.content;

    if (!analysisText) {
      return NextResponse.json(
        { error: "No analysis received" },
        { status: 500 }
      );
    }

    const analysis = JSON.parse(analysisText);

    return NextResponse.json(analysis);
  } catch (error) {
    console.error("Error analyzing resume:", error);
    return NextResponse.json(
      { error: "Failed to analyze resume" },
      { status: 500 }
    );
  }
}

