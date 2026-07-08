import { NextResponse } from 'next/server';
import connectDB, { getLocalData, saveLocalData } from '@/lib/mongodb';
import LearningHistory from '@/models/LearningHistory';
import path from 'path';

const HISTORY_FILE = path.join(process.cwd(), 'data', 'history.json');

export async function GET(request) {
    try {
        const db = await connectDB();
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');

        if (!userId) {
            return NextResponse.json({ success: false, error: 'User ID required' }, { status: 400 });
        }

        // Check if database is in fallback mode
        if (db && db.isFallback) {
            const allHistory = getLocalData(HISTORY_FILE);
            const history = allHistory
                .filter(item => item.userId === userId)
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            return NextResponse.json({ success: true, history });
        }

        const history = await LearningHistory.find({ userId }).sort({ createdAt: -1 });

        return NextResponse.json({ success: true, history });
    } catch (error) {
        console.error('History API error:', error);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const db = await connectDB();
        const { userId, topic, content } = await request.json();

        if (!userId || !topic) {
            return NextResponse.json(
                { success: false, error: 'User ID and topic required' },
                { status: 400 }
            );
        }

        // Check if database is in fallback mode
        if (db && db.isFallback) {
            const allHistory = getLocalData(HISTORY_FILE);
            const historyItem = {
                _id: 'local_' + Math.random().toString(36).substr(2, 9),
                userId,
                topic,
                content: content || { text: '', videos: [], images: [] },
                createdAt: new Date().toISOString(),
            };
            allHistory.push(historyItem);
            saveLocalData(HISTORY_FILE, allHistory);
            return NextResponse.json({ success: true, historyItem });
        }

        const historyItem = await LearningHistory.create({
            userId,
            topic,
            content,
        });

        return NextResponse.json({ success: true, historyItem });
    } catch (error) {
        console.error('History API error:', error);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
