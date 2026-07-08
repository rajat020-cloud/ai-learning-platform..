import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';

const MONGODB_URI = process.env.MONGODB_URI;

let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null, isFallback: false };
}

// Local JSON fallback helpers
const FALLBACK_DIR = path.join(process.cwd(), 'data');

export const getLocalData = (filePath) => {
    // Ensure directory exists
    if (!fs.existsSync(FALLBACK_DIR)) {
        fs.mkdirSync(FALLBACK_DIR, { recursive: true });
    }
    if (!fs.existsSync(filePath)) {
        return [];
    }
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(data || '[]');
    } catch (e) {
        console.error('Failed to read local data file:', filePath, e);
        return [];
    }
};

export const saveLocalData = (filePath, data) => {
    try {
        // Ensure directory exists
        if (!fs.existsSync(FALLBACK_DIR)) {
            fs.mkdirSync(FALLBACK_DIR, { recursive: true });
        }
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
        return true;
    } catch (e) {
        console.error('Failed to write local data file:', filePath, e);
        return false;
    }
};

async function connectDB() {
    // If fallback is already active, return the status
    if (cached.isFallback) {
        return { isFallback: true };
    }

    if (!MONGODB_URI) {
        console.warn('MONGODB_URI not defined. Using local JSON fallback.');
        cached.isFallback = true;
        return { isFallback: true };
    }

    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        const opts = {
            bufferCommands: false,
            serverSelectionTimeoutMS: 4000, // Fail quickly to use fallback
        };

        cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
            return mongoose;
        });
    }

    try {
        cached.conn = await cached.promise;
        return cached.conn;
    } catch (e) {
        cached.promise = null;
        console.error('MongoDB connection failed. Falling back to local JSON files:', e.message);
        cached.isFallback = true;
        return { isFallback: true };
    }
}

export default connectDB;
