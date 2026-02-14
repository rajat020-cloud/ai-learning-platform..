import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(request) {
    try {
        await connectDB();
        const { firebaseUid, email, displayName, photoURL } = await request.json();

        // Find or create user
        let user = await User.findOne({ firebaseUid });

        if (user) {
            // Update last login
            user.lastLogin = new Date();
            await user.save();
        } else {
            // Create new user
            user = await User.create({
                firebaseUid,
                email,
                displayName,
                photoURL,
            });
        }

        return NextResponse.json({ success: true, user });
    } catch (error) {
        console.error('User API error:', error);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function GET(request) {
    try {
        await connectDB();
        const { searchParams } = new URL(request.url);
        const firebaseUid = searchParams.get('firebaseUid');

        if (!firebaseUid) {
            return NextResponse.json({ success: false, error: 'Firebase UID required' }, { status: 400 });
        }

        const user = await User.findOne({ firebaseUid });

        if (!user) {
            return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({ success: true, user });
    } catch (error) {
        console.error('User API error:', error);
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
