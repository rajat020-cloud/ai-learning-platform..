'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useAuth } from '@/components/AuthProvider';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import AnimatedFeature from '@/components/AnimatedFeature';

export default function Home() {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && user) {
            router.push('/learn');
        }
    }, [user, loading, router]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="loading text-4xl">🚀</div>
            </div>
        );
    }

    return (
        <main className="min-h-screen">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
                {/* Animated background elements */}
                <div className="absolute inset-0 overflow-hidden">
                    <motion.div
                        className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"
                        animate={{
                            y: [0, 30, 0],
                            x: [0, 20, 0],
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    />
                    <motion.div
                        className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
                        animate={{
                            y: [0, -40, 0],
                            x: [0, -30, 0],
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    />
                </div>

                {/* Hero Content */}
                <div className="relative z-10 text-center max-w-5xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-6xl md:text-8xl font-bold mb-6">
                            Learn Anything,
                            <br />
                            <span className="gradient-text">Powered by AI</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
                            Your personal AI learning companion. Get curated content, videos, and visual
                            resources for any topic you want to master.
                        </p>
                        <div className="flex gap-4 justify-center">
                            <Link href="/login">
                                <motion.button
                                    className="btn-primary text-lg px-8 py-4"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Start Learning
                                </motion.button>
                            </Link>
                            <motion.button
                                className="btn-secondary text-lg px-8 py-4"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => {
                                    document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
                                }}
                            >
                                Learn More
                            </motion.button>
                        </div>
                    </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <div className="text-4xl">⬇️</div>
                </motion.div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-5xl font-bold mb-4 gradient-text">Why Choose AI Learn?</h2>
                        <p className="text-xl text-gray-300">
                            Experience the future of personalized education
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <AnimatedFeature
                            icon="🤖"
                            title="AI-Powered Content"
                            description="Get instant, comprehensive explanations on any topic using advanced AI technology."
                            delay={0}
                        />
                        <AnimatedFeature
                            icon="🎥"
                            title="Curated Videos"
                            description="Access handpicked video resources that complement your learning journey."
                            delay={0.2}
                        />
                        <AnimatedFeature
                            icon="🖼️"
                            title="Visual Learning"
                            description="Enhance understanding with relevant images and visual aids for every topic."
                            delay={0.4}
                        />
                        <AnimatedFeature
                            icon="📚"
                            title="Learning History"
                            description="Track your progress and revisit past topics anytime with saved learning sessions."
                            delay={0}
                        />
                        <AnimatedFeature
                            icon="⚡"
                            title="Instant Results"
                            description="Get comprehensive learning materials in seconds, not hours of searching."
                            delay={0.2}
                        />
                        <AnimatedFeature
                            icon="🎯"
                            title="Personalized"
                            description="Every learning session is tailored to your specific questions and interests."
                            delay={0.4}
                        />
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-20 px-6 bg-gradient-to-b from-transparent to-purple-900/10">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-5xl font-bold mb-4 gradient-text">How It Works</h2>
                        <p className="text-xl text-gray-300">Three simple steps to start learning</p>
                    </motion.div>

                    <div className="space-y-8">
                        {[
                            {
                                step: '1',
                                title: 'Sign Up',
                                description: 'Create your account with email or Google in seconds',
                            },
                            {
                                step: '2',
                                title: 'Ask Anything',
                                description: 'Type what you want to learn - from quantum physics to cooking',
                            },
                            {
                                step: '3',
                                title: 'Learn & Grow',
                                description: 'Get instant, comprehensive learning materials and track your progress',
                            },
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="card p-8 flex items-center gap-6"
                            >
                                <div className="text-6xl font-bold gradient-text">{item.step}</div>
                                <div>
                                    <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                                    <p className="text-gray-300">{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto text-center card p-12"
                >
                    <h2 className="text-5xl font-bold mb-6">Ready to Start Learning?</h2>
                    <p className="text-xl text-gray-300 mb-8">
                        Join thousands of learners exploring new topics every day
                    </p>
                    <Link href="/login">
                        <motion.button
                            className="btn-primary text-lg px-12 py-4"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Get Started Free
                        </motion.button>
                    </Link>
                </motion.div>
            </section>

            {/* Footer */}
            <footer className="py-8 px-6 text-center text-gray-400 border-t border-white/10">
                <p>© 2026 AI Learn. Powered by Gemini AI.</p>
            </footer>
        </main>
    );
}
