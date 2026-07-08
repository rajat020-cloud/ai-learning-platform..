import { NextResponse } from 'next/server';
import connectDB, { getLocalData, saveLocalData } from '@/lib/mongodb';
import User from '@/models/User';
import path from 'path';

const USERS_FILE = path.join(process.cwd(), 'data', 'users.json');

export async function POST(request) {
    try {
        const db = await connectDB();
        const { firebaseUid, email, displayName, photoURL } = await request.json();

        // Check if database is in fallback mode
        if (db && db.isFallback) {
            const allUsers = getLocalData(USERS_FILE);
            let user = allUsers.find(u => u.firebaseUid === firebaseUid);

            if (user) {
                user.lastLogin = new Date().toISOString();
            } else {
                user = {
                    _id: 'local_' + Math.random().toString(36).substr(2, 9),
                    firebaseUid,
                    email,
                    displayName: displayName || '',
                    photoURL: photoURL || '',
                    createdAt: new Date().toISOString(),
                    lastLogin: new Date().toISOString(),
                };
                allUsers.push(user);
            }
            saveLocalData(USERS_FILE, allUsers);
            return NextResponse.json({ success: true, user });
        }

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
        const db = await connectDB();
        const { searchParams } = new URL(request.url);
        const firebaseUid = searchParams.get('firebaseUid');

        if (!firebaseUid) {
            return NextResponse.json({ success: false, error: 'Firebase UID required' }, { status: 400 });
        }

        // Check if database is in fallback mode
        if (db && db.isFallback) {
            const allUsers = getLocalData(USERS_FILE);
            const user = allUsers.find(u => u.firebaseUid === firebaseUid);

            if (!user) {
                return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });
            }

            return NextResponse.json({ success: true, user });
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
