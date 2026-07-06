export const createLearningPrompt = (topic) => {
    return `You are an expert educational content curator. A student wants to learn about: "${topic}"

Please provide a comprehensive learning resource that includes:

1. **Text Explanation**: A clear, easy-to-understand explanation of the topic (2-3 paragraphs)

2. **Video Resources**: Provide 2-3 specific search queries (keywords) for YouTube that would help explain this topic (e.g. 'Photosynthesis simple explanation', 'Photosynthesis process animation'). Do NOT output URLs, only output search queries.

3. **Visual Resources**: Suggest 2-3 image search queries or descriptions that would help visualize this concept.

Format your response EXACTLY as follows:

TEXT:
[Your explanation here]

VIDEOS:
- [YouTube search query 1]
- [YouTube search query 2]
- [YouTube search query 3]

IMAGES:
- [Image search query 1]
- [Image search query 2]
- [Image search query 3]

Make sure the content is beginner-friendly, engaging, and accurate.`;
};

export const parseLearningContent = (response) => {
    const content = {
        text: '',
        videos: [],
        images: [],
    };

    try {
        const sections = response.split(/TEXT:|VIDEOS:|IMAGES:/);

        // Extract text
        if (sections[1]) {
            content.text = sections[1].trim();
        }

        // Extract videos
        if (sections[2]) {
            const videoLines = sections[2].trim().split('\n');
            content.videos = videoLines
                .filter(line => line.trim().startsWith('-'))
                .map(line => line.replace('-', '').trim())
                .filter(url => url.length > 0);
        }

        // Extract images
        if (sections[3]) {
            const imageLines = sections[3].trim().split('\n');
            content.images = imageLines
                .filter(line => line.trim().startsWith('-'))
                .map(line => line.replace('-', '').trim())
                .filter(query => query.length > 0);
        }
    } catch (error) {
        console.error('Error parsing content:', error);
    }

    return content;
};
