'use client';

import { motion } from 'framer-motion';

export default function ContentDisplay({ content, loading }) {
    if (loading) {
        return (
            <div className="card p-8 text-center">
                <div className="loading">
                    <div className="text-4xl mb-4">🤖</div>
                    <p className="text-gray-300">Generating your learning content...</p>
                </div>
            </div>
        );
    }

    if (!content) {
        return null;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
        >
            {/* Text Content */}
            {content.text && (
                <div className="card p-6">
                    <h3 className="text-xl font-bold mb-4 gradient-text">📚 Explanation</h3>
                    <p className="text-gray-300 leading-relaxed whitespace-pre-line">{content.text}</p>
                </div>
            )}

            {/* Video Resources */}
            {content.videos && content.videos.length > 0 && (
                <div className="card p-6">
                    <h3 className="text-xl font-bold mb-4 gradient-text">🎥 Video Resources</h3>
                    <div className="space-y-3">
                        {content.videos.map((video, index) => (
                            <a
                                key={index}
                                href={video}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">▶️</span>
                                    <span className="text-purple-300 hover:text-purple-200 break-all">{video}</span>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            )}

            {/* Image Resources */}
            {content.images && content.images.length > 0 && (
                <div className="card p-6">
                    <h3 className="text-xl font-bold mb-4 gradient-text">🖼️ Visual Resources</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {content.images.map((image, index) => (
                            <div key={index} className="p-4 bg-white/5 rounded-lg">
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">🔍</span>
                                    <span className="text-gray-300">{image}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </motion.div>
    );
}
