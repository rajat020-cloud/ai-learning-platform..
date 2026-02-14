import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import LearningHistory from '@/models/LearningHistory';

export async function GET(request) {
    try {
        await connectDB();
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');

        if (!userId) {
            return NextResponse.json({ success: false, error: 'User ID required' }, { status: 400 });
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
        await connectDB();
        const { userId, topic, content } = await request.json();

        if (!userId || !topic) {
            return NextResponse.json(
                { success: false, error: 'User ID and topic required' },
                { status: 400 }
            );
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
