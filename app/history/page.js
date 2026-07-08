'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/AuthProvider';
import Navbar from '@/components/Navbar';
import ContentDisplay from '@/components/ContentDisplay';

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
                                    className="card p-6 cursor-pointer flex flex-col justify-between hover:border-purple-500/50 hover:shadow-xl group"
                                    onClick={() => setSelectedItem(item)}
                                >
                                    <div>
                                        <div className="flex items-start justify-between mb-3">
                                            <h3 className="text-xl font-bold gradient-text flex-1 group-hover:text-purple-300 transition-colors">
                                                {item.topic}
                                            </h3>
                                            <span className="text-2xl ml-2">📚</span>
                                        </div>
                                        <p className="text-xs text-gray-400 mb-4">{formatDate(item.createdAt)}</p>
                                        <p className="text-gray-300 text-sm line-clamp-3 leading-relaxed mb-4">
                                            {item.content.text}
                                        </p>
                                    </div>
                                    <div className="mt-2 text-sm text-purple-400 font-semibold flex items-center gap-1 group-hover:text-purple-300 transition-colors">
                                        View Details ↗
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </main>

            {/* Modal Overlay for viewing details */}
            <AnimatePresence>
                {selectedItem && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedItem(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/70 backdrop-blur-md overflow-y-auto"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 30 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-[#0f0f1e]/95 border border-white/10 rounded-2xl w-full max-w-4xl max-h-[85vh] overflow-y-auto p-6 md:p-10 shadow-2xl relative custom-scrollbar"
                        >
                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedItem(null)}
                                className="absolute top-6 right-6 text-gray-400 hover:text-white text-xl transition-colors w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center"
                            >
                                ✕
                            </button>

                            <div className="mb-8 pr-12">
                                <span className="bg-purple-500/10 text-purple-300 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                                    Learning Session
                                </span>
                                <h2 className="text-3xl md:text-4xl font-bold gradient-text mt-3 mb-2">{selectedItem.topic}</h2>
                                <p className="text-sm text-gray-400">{formatDate(selectedItem.createdAt)}</p>
                            </div>

                            <div className="border-t border-white/10 pt-8">
                                <ContentDisplay content={selectedItem.content} loading={false} />
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
