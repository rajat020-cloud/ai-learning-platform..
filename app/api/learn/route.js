import { NextResponse } from 'next/server';
import { getGeminiModel } from '@/lib/gemini';
import { createLearningPrompt, parseLearningContent } from '@/lib/prompts';

async function searchYouTube(query) {
    try {
        const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        });
        const html = await response.text();
        
        // Find ytInitialData JSON
        const match = html.match(/var ytInitialData = ({.*?});<\/script>/);
        if (!match) {
            return [];
        }
        
        const data = JSON.parse(match[1]);
        const videos = [];
        
        // Traverse the ytInitialData structure to find videos
        const contents = data.contents?.twoColumnSearchResultsRenderer?.primaryContents?.sectionListRenderer?.contents;
        if (!contents) return [];
        
        for (const content of contents) {
            const itemSection = content.itemSectionRenderer;
            if (!itemSection?.contents) continue;
            
            for (const item of itemSection.contents) {
                const videoRenderer = item.videoRenderer;
                if (videoRenderer && videoRenderer.videoId) {
                    const videoId = videoRenderer.videoId;
                    const title = videoRenderer.title?.runs?.[0]?.text || '';
                    videos.push({
                        id: videoId,
                        title: title,
                        url: `https://www.youtube.com/watch?v=${videoId}`
                    });
                    if (videos.length >= 3) break;
                }
            }
            if (videos.length >= 3) break;
        }
        
        return videos;
    } catch (e) {
        console.error("Error searching youtube:", e);
        return [];
    }
}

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

        // Fetch real YouTube videos in parallel based on the generated search queries
        if (content.videos && content.videos.length > 0) {
            try {
                const searchPromises = content.videos.map(async (query) => {
                    // Strip brackets/quotes if LLM returns them
                    const cleanedQuery = query.replace(/[\[\]"]/g, '').trim();
                    if (!cleanedQuery) return null;
                    const results = await searchYouTube(cleanedQuery);
                    if (results && results[0]) {
                        return `${results[0].title} ||| ${results[0].url}`;
                    } else {
                        // Fallback: Link to search page
                        return `Search YouTube: ${cleanedQuery} ||| https://www.youtube.com/results?search_query=${encodeURIComponent(cleanedQuery)}`;
                    }
                });
                const fetchedVideos = await Promise.all(searchPromises);
                content.videos = fetchedVideos.filter(Boolean);
            } catch (youtubeError) {
                console.error('Error fetching YouTube videos:', youtubeError);
                content.videos = content.videos.map(query => {
                    const cleaned = query.replace(/[\[\]"]/g, '').trim();
                    return `Search YouTube: ${cleaned} ||| https://www.youtube.com/results?search_query=${encodeURIComponent(cleaned)}`;
                });
            }
        } else {
            // Fallback: search by topic name itself
            try {
                const results = await searchYouTube(topic);
                if (results && results.length > 0) {
                    content.videos = results.map(v => `${v.title} ||| ${v.url}`);
                } else {
                    content.videos = [`Search YouTube: ${topic} ||| https://www.youtube.com/results?search_query=${encodeURIComponent(topic)}`];
                }
            } catch (fallbackError) {
                content.videos = [`Search YouTube: ${topic} ||| https://www.youtube.com/results?search_query=${encodeURIComponent(topic)}`];
            }
        }

        return NextResponse.json({ success: true, content });
    } catch (error) {
        console.error('Learn API error:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to generate content. Please try again.' },
            { status: 500 }
        );
    }
}
