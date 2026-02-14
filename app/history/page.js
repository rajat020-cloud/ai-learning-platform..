'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/AuthProvider';
import Navbar from '@/components/Navbar';

export default function HistoryPage() {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedItem, setSelectedItem] = useState(null);
    const { user, loading: authLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!authLoading && !user) {
            router.push('/login');
        }
    }, [user, authLoading, router]);

    useEffect(() => {
        if (user) {
            fetchHistory();
        }
    }, [user]);

    const fetchHistory = async () => {
        try {
            const response = await fetch(`/api/history?userId=${user.uid}`);
            const data = await response.json();

            if (data.success) {
                setHistory(data.history);
            }
        } catch (error) {
            console.error('Error fetching history:', error);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    if (authLoading || loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="loading text-4xl">📚</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            <Navbar user={user} />

            <main className="pt-24 pb-12 px-6">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-12"
                    >
                        <h1 className="text-5xl font-bold mb-4">
                            Your <span className="gradient-text">Learning History</span>
                        </h1>
                        <p className="text-gray-300 text-lg">
                            Revisit your past learning sessions and track your progress
                        </p>
                    </motion.div>

                    {history.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="card p-12 text-center"
                        >
                            <div className="text-6xl mb-4">📖</div>
                            <h2 className="text-2xl font-bold mb-2">No learning history yet</h2>
                            <p className="text-gray-300 mb-6">Start learning to see your history here</p>
                            <button onClick={() => router.push('/learn')} className="btn-primary">
                                Start Learning
                            </button>
                        </motion.div>
                    ) : (
                        <div className="grid md:grid-cols-2 gap-6">
                            {history.map((item, index) => (
                                <motion.div
                                    key={item._id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="card p-6 cursor-pointer"
                                    onClick={() => setSelectedItem(selectedItem === item._id ? null : item._id)}
                                >
                                    <div className="flex items-start justify-between mb-3">
                                        <h3 className="text-xl font-bold gradient-text flex-1">{item.topic}</h3>
                                        <span className="text-2xl ml-2">
                                            {selectedItem === item._id ? '📖' : '📚'}
                                        </span>
                                    </div>

                                    <p className="text-sm text-gray-400 mb-4">{formatDate(item.createdAt)}</p>

                                    {selectedItem === item._id && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="space-y-4 mt-4 pt-4 border-t border-white/10"
                                        >
                                            {/* Text Content */}
                                            {item.content.text && (
                                                <div>
                                                    <h4 className="font-semibold mb-2 text-purple-300">📝 Explanation</h4>
                                                    <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-line">
                                                        {item.content.text.substring(0, 300)}
                                                        {item.content.text.length > 300 && '...'}
                                                    </p>
                                                </div>
                                            )}

                                            {/* Videos */}
                                            {item.content.videos && item.content.videos.length > 0 && (
                                                <div>
                                                    <h4 className="font-semibold mb-2 text-purple-300">
                                                        🎥 {item.content.videos.length} Video(s)
                                                    </h4>
                                                </div>
                                            )}

                                            {/* Images */}
                                            {item.content.images && item.content.images.length > 0 && (
                                                <div>
                                                    <h4 className="font-semibold mb-2 text-purple-300">
                                                        🖼️ {item.content.images.length} Visual Resource(s)
                                                    </h4>
                                                </div>
                                            )}
                                        </motion.div>
                                    )}

                                    <div className="mt-4 text-sm text-gray-400">
                                        Click to {selectedItem === item._id ? 'collapse' : 'expand'}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
