'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/components/AuthProvider';
import Navbar from '@/components/Navbar';
import ContentDisplay from '@/components/ContentDisplay';

export default function LearnPage() {
    const [topic, setTopic] = useState('');
    const [content, setContent] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { user, loading: authLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!authLoading && !user) {
            router.push('/login');
        }
    }, [user, authLoading, router]);

    const handleLearn = async (e) => {
        e.preventDefault();
        if (!topic.trim()) return;

        setLoading(true);
        setError('');
        setContent(null);

        try {
            // Generate content
            const learnResponse = await fetch('/api/learn', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ topic }),
            });

            const learnData = await learnResponse.json();

            if (!learnData.success) {
                throw new Error(learnData.error || 'Failed to generate content');
            }

            setContent(learnData.content);

            // Save to history
            if (user) {
                await fetch('/api/history', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        userId: user.uid,
                        topic,
                        content: learnData.content,
                    }),
                });
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleNextQuestion = () => {
        setTopic('');
        setContent(null);
        setError('');
    };

    if (authLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="loading text-4xl">🚀</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            <Navbar user={user} />

            <main className="pt-24 pb-12 px-6">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-12"
                    >
                        <h1 className="text-5xl font-bold mb-4">
                            What would you like to <span className="gradient-text">learn today</span>?
                        </h1>
                        <p className="text-gray-300 text-lg">
                            Ask me anything, and I&apos;ll provide comprehensive learning materials
                        </p>
                    </motion.div>

                    {/* Input Form */}
                    {!content && (
                        <motion.form
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            onSubmit={handleLearn}
                            className="mb-12"
                        >
                            <div className="card p-6">
                                <input
                                    type="text"
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    placeholder="e.g., How does photosynthesis work?"
                                    className="input-field text-lg mb-4"
                                    disabled={loading}
                                    autoFocus
                                />
                                <button
                                    type="submit"
                                    className="btn-primary w-full text-lg"
                                    disabled={loading || !topic.trim()}
                                >
                                    {loading ? '🤖 Generating content...' : '✨ Start Learning'}
                                </button>
                            </div>
                        </motion.form>
                    )}

                    {/* Error Message */}
                    {error && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200"
                        >
                            {error}
                        </motion.div>
                    )}

                    {/* Content Display */}
                    <ContentDisplay content={content} loading={loading} />

                    {/* Next Question Button */}
                    {content && !loading && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="mt-8 text-center"
                        >
                            <button onClick={handleNextQuestion} className="btn-primary text-lg px-8 py-4">
                                🎯 Learn Something Else
                            </button>
                        </motion.div>
                    )}
                </div>
            </main>
        </div>
    );
}
