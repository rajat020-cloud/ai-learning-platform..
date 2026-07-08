import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
import path from 'path';

let genAI = null;

export const getGeminiModel = () => {
    if (!genAI) {
        let apiKey = process.env.GEMINI_API_KEY;

        // Fallback: If GEMINI_API_KEY in the shell is polluted (starts with 'AQ.' or is not the correct key),
        // we read the correct key directly from the local project .env file.
        if (!apiKey || apiKey.startsWith('AQ.')) {
            try {
                const envPath = path.join(process.cwd(), '.env');
                if (fs.existsSync(envPath)) {
                    const envContent = fs.readFileSync(envPath, 'utf8');
                    const match = envContent.match(/GEMINI_API_KEY\s*=\s*([^\s#]+)/);
                    if (match && match[1]) {
                        apiKey = match[1].replace(/['"]/g, '').trim();
                    }
                }
            } catch (err) {
                console.warn('Failed to read .env file directly:', err);
            }
        }

        genAI = new GoogleGenerativeAI(apiKey || '');
    }
    return genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
};

export default getGeminiModel;

