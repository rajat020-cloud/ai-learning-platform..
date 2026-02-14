'use client';

import { useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';

export default function AnimatedFeature({ icon, title, description, delay = 0 }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const controls = useAnimation();

    useEffect(() => {
        if (isInView) {
            controls.start('visible');
        }
    }, [isInView, controls]);

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={{
                hidden: { opacity: 0, y: 50 },
                visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                        duration: 0.6,
                        delay: delay,
                        ease: 'easeOut',
                    },
                },
            }}
            className="card p-8 text-center"
        >
            <div className="text-5xl mb-4">{icon}</div>
            <h3 className="text-2xl font-bold mb-3 gradient-text">{title}</h3>
            <p className="text-gray-300 leading-relaxed">{description}</p>
        </motion.div>
    );
}
