'use client';

import { motion } from 'framer-motion';

const getYouTubeId = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
};

export default function ContentDisplay({ content, loading }) {
    if (loading) {
        return (
            <div className="card p-12 text-center flex flex-col items-center justify-center min-h-[300px]">
                <div className="loading flex flex-col items-center gap-4">
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            rotate: [0, 360, 360],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="text-6xl"
                    >
                        🤖
                    </motion.div>
                    <p className="text-xl text-gray-300 font-medium gradient-text">Generating your learning path...</p>
                    <p className="text-sm text-gray-400 max-w-md">Gemini is curating text, searching YouTube videos, and structuring topics for you.</p>
                </div>
            </div>
        );
    }

    if (!content) {
        return null;
    }

    const paragraphs = content.text ? content.text.split('\n\n').filter(p => p.trim()) : [];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 25 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: 'spring',
                stiffness: 100,
                damping: 15
            }
        }
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
        >
            {/* Text Content */}
            {content.text && (
                <motion.div 
                    variants={itemVariants} 
                    className="card p-8 border-l-4 border-l-purple-500 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />
                    <h3 className="text-2xl font-bold mb-6 gradient-text flex items-center gap-2">
                        <span>📚</span> Explanation
                    </h3>
                    <div className="space-y-4">
                        {paragraphs.map((p, idx) => (
                            <p key={idx} className="text-gray-300 leading-relaxed text-lg last:mb-0">
                                {p}
                            </p>
                        ))}
                    </div>
                </motion.div>
            )}

            {/* Video Resources */}
            {content.videos && content.videos.length > 0 && (
                <motion.div variants={itemVariants} className="card p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
                    <h3 className="text-2xl font-bold mb-6 gradient-text flex items-center gap-2">
                        <span>🎥</span> Video Resources
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {content.videos.map((video, index) => {
                            const parts = video.split(' ||| ');
                            const title = parts.length > 1 ? parts[0] : 'YouTube Video';
                            const url = parts.length > 1 ? parts[1] : video;
                            const videoId = getYouTubeId(url);
                            const thumbnailUrl = videoId 
                                ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
                                : null;

                            return (
                                <motion.a
                                    key={index}
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ y: -6, scale: 1.02 }}
                                    className="group flex flex-col bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/50 hover:bg-white/10 hover:shadow-[0_10px_30px_rgba(102,126,234,0.15)] transition-all duration-300"
                                >
                                    {/* Thumbnail Cover */}
                                    <div className="relative aspect-video w-full overflow-hidden bg-gray-900 flex items-center justify-center">
                                        {thumbnailUrl ? (
                                            <img
                                                src={thumbnailUrl}
                                                alt={title}
                                                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                                                loading="lazy"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gradient-to-br from-purple-900/50 to-blue-900/50 flex items-center justify-center">
                                                <span className="text-5xl">▶️</span>
                                            </div>
                                        )}
                                        {/* Play Overlay */}
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                            <div className="w-14 h-14 bg-purple-600 rounded-full flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
                                                <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M8 5v14l11-7z" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Info Details */}
                                    <div className="p-5 flex-grow flex flex-col justify-between gap-3">
                                        <div>
                                            <h4 className="text-lg font-bold text-white group-hover:text-purple-300 line-clamp-2 transition-colors duration-200">
                                                {title}
                                            </h4>
                                        </div>
                                        <div className="flex items-center justify-between text-xs text-gray-400">
                                            <span className="bg-red-500/20 text-red-300 px-2.5 py-1 rounded-full font-semibold">YouTube</span>
                                            <span className="text-purple-400 group-hover:underline">Watch Video ↗</span>
                                        </div>
                                    </div>
                                </motion.a>
                            );
                        })}
                    </div>
                </motion.div>
            )}

            {/* Image Resources */}
            {content.images && content.images.length > 0 && (
                <motion.div variants={itemVariants} className="card p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 rounded-full blur-2xl pointer-events-none" />
                    <h3 className="text-2xl font-bold mb-6 gradient-text flex items-center gap-2">
                        <span>🖼️</span> Visual Resources
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {content.images.map((image, index) => {
                            const cleanedImage = image.replace(/[\[\]"]/g, '').trim();
                            const searchUrl = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(cleanedImage)}`;
                            return (
                                <motion.a
                                    key={index}
                                    href={searchUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.02, x: 4 }}
                                    className="p-5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/30 rounded-xl flex items-center justify-between group transition-all duration-300 cursor-pointer"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-xl text-blue-300 group-hover:bg-blue-500/20 group-hover:scale-110 transition-all duration-300">
                                            🔍
                                        </div>
                                        <span className="text-gray-200 group-hover:text-white font-medium">{cleanedImage}</span>
                                    </div>
                                    <span className="text-xs text-blue-400 font-semibold group-hover:underline flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        Search Images ↗
                                    </span>
                                </motion.a>
                            );
                        })}
                    </div>
                </motion.div>
            )}
        </motion.div>
    );
}
