import { NextResponse } from 'next/server';
import { getGeminiModel } from '@/lib/gemini';
import { createLearningPrompt, parseLearningContent } from '@/lib/prompts';

export async function POST(request) {
    try {
        const { topic } = await request.json();

        if (!topic) {
            return NextResponse.json({ success: false, error: 'Topic required' }, { status: 400 });
        }

        // Generate content using Gemini
        const model = getGeminiModel();
        const prompt = createLearningPrompt(topic);
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Parse the response
        const content = parseLearningContent(text);

        return NextResponse.json({ success: true, content });
    } catch (error) {
        console.error('Learn API error:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to generate content. Please try again.' },
            { status: 500 }
        );
    }
}
