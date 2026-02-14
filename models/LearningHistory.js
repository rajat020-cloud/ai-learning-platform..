import mongoose from 'mongoose';

const LearningHistorySchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        index: true,
    },
    topic: {
        type: String,
        required: true,
    },
    content: {
        text: {
            type: String,
            default: '',
        },
        videos: {
            type: [String],
            default: [],
        },
        images: {
            type: [String],
            default: [],
        },
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.models.LearningHistory || mongoose.model('LearningHistory', LearningHistorySchema);
