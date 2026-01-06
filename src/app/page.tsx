'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import DenoSprite from '@/components/DenoSprite';

type AnimationType = 'idle' | 'run';

export default function Home() {
    const [showTitle, setShowTitle] = useState(true);
    const [showCharacters, setShowCharacters] = useState(false);
    const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

    // Animation states for each character
    const [douxAnim, setDouxAnim] = useState<AnimationType>('run');
    const [mortAnim, setMortAnim] = useState<AnimationType>('idle');
    const [tardAnim, setTardAnim] = useState<AnimationType>('run');
    const [vitaAnim, setVitaAnim] = useState<AnimationType>('run');

    useEffect(() => {
        // Set initial window size
        setWindowSize({ width: window.innerWidth, height: window.innerHeight });

        // Handle window resize
        const handleResize = () => {
            setWindowSize({ width: window.innerWidth, height: window.innerHeight });
        };

        window.addEventListener('resize', handleResize);

        // Show title for 2 seconds, then fade out
        const titleTimer = setTimeout(() => {
            setShowTitle(false);
        }, 2000);

        // Show characters after title starts fading
        const charactersTimer = setTimeout(() => {
            setShowCharacters(true);
        }, 2500);

        // Animation switching intervals - each character switches independently
        const douxInterval = setInterval(() => {
            setDouxAnim(prev => prev === 'run' ? 'idle' : 'run');
        }, Math.random() * 2000 + 4000); // 4-6 seconds

        const mortInterval = setInterval(() => {
            setMortAnim(prev => prev === 'idle' ? 'run' : 'idle');
        }, Math.random() * 2000 + 5000); // 5-7 seconds

        const tardInterval = setInterval(() => {
            setTardAnim(prev => prev === 'run' ? 'idle' : 'run');
        }, Math.random() * 2000 + 3000); // 3-5 seconds

        const vitaInterval = setInterval(() => {
            setVitaAnim(prev => prev === 'run' ? 'idle' : 'run');
        }, Math.random() * 2000 + 4000); // 4-6 seconds

        return () => {
            clearTimeout(titleTimer);
            clearTimeout(charactersTimer);
            window.removeEventListener('resize', handleResize);
            clearInterval(douxInterval);
            clearInterval(mortInterval);
            clearInterval(tardInterval);
            clearInterval(vitaInterval);
        };
    }, []);

    // Responsive sprite size
    const isMobile = windowSize.width < 768;
    const spriteSize = isMobile ? 80 : 120;

    return (
        <main className="min-h-screen overflow-hidden relative bg-gradient-to-br from-purple-200 via-blue-200 to-cyan-200">
            {/* Pixel art background */}
            <div
                className="fixed inset-0 opacity-20 pointer-events-none"
                style={{
                    backgroundImage: 'url(/bg.png)',
                    backgroundRepeat: 'repeat',
                    backgroundSize: isMobile ? '64px 64px' : '128px 128px',
                }}
            />

            {/* Title Animation */}
            <AnimatePresence>
                {showTitle && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.5 }}
                        transition={{ duration: 1 }}
                        className="fixed inset-0 flex items-center justify-center z-50"
                    >
                        <h1 className="font-pixel text-4xl sm:text-6xl md:text-9xl text-pixel-cyan px-4">
                            DENO
                        </h1>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Characters Playing */}
            <AnimatePresence>
                {showCharacters && windowSize.width > 0 && (
                    <div className="relative w-full h-screen">
                        {/* Doux - Running + Draggable */}
                        <motion.div
                            drag
                            dragMomentum={false}
                            dragElastic={0.1}
                            dragConstraints={{
                                left: 0,
                                right: windowSize.width - spriteSize,
                                top: 0,
                                bottom: windowSize.height - spriteSize
                            }}
                            whileDrag={{ scale: 1.1, cursor: 'grabbing' }}
                            animate={{
                                x: isMobile ? [20, windowSize.width * 0.7, 20] : [100, windowSize.width * 0.8, 100],
                                y: isMobile ? [100, 90, 100] : [200, 180, 200],
                            }}
                            transition={{
                                duration: 10,
                                repeat: Infinity,
                                ease: 'linear'
                            }}
                            className="absolute cursor-grab active:cursor-grabbing"
                        >
                            <DenoSprite sprite="doux" animation={douxAnim} size={spriteSize} />
                        </motion.div>

                        {/* Mort - Jumping + Draggable */}
                        <motion.div
                            drag
                            dragMomentum={false}
                            dragElastic={0.1}
                            dragConstraints={{
                                left: 0,
                                right: windowSize.width - spriteSize,
                                top: 0,
                                bottom: windowSize.height - spriteSize
                            }}
                            whileDrag={{ scale: 1.1, cursor: 'grabbing' }}
                            initial={{
                                opacity: 0,
                                x: windowSize.width * (isMobile ? 0.15 : 0.25),
                                y: windowSize.height * 0.5
                            }}
                            animate={{
                                opacity: 1,
                                y: [windowSize.height * 0.5, windowSize.height * 0.5 - 50, windowSize.height * 0.5],
                            }}
                            transition={{
                                opacity: { duration: 0.5 },
                                y: {
                                    duration: 1.5,
                                    repeat: Infinity,
                                    ease: 'easeInOut'
                                }
                            }}
                            className="absolute cursor-grab active:cursor-grabbing"
                        >
                            <DenoSprite sprite="mort" animation={mortAnim} size={spriteSize} />
                        </motion.div>

                        {/* Tard - Circle Movement + Draggable */}
                        <motion.div
                            drag
                            dragMomentum={false}
                            dragElastic={0.1}
                            dragConstraints={{
                                left: 0,
                                right: windowSize.width - spriteSize,
                                top: 0,
                                bottom: windowSize.height - spriteSize
                            }}
                            whileDrag={{ scale: 1.1, cursor: 'grabbing' }}
                            initial={{
                                opacity: 0,
                                x: windowSize.width * (isMobile ? 0.5 : 0.6),
                                y: windowSize.height * (isMobile ? 0.3 : 0.4)
                            }}
                            animate={{
                                opacity: 1,
                                x: [
                                    windowSize.width * (isMobile ? 0.5 : 0.6),
                                    windowSize.width * (isMobile ? 0.5 : 0.6) + 100,
                                    windowSize.width * (isMobile ? 0.5 : 0.6),
                                    windowSize.width * (isMobile ? 0.5 : 0.6) - 100,
                                    windowSize.width * (isMobile ? 0.5 : 0.6)
                                ],
                                y: [
                                    windowSize.height * (isMobile ? 0.3 : 0.4),
                                    windowSize.height * (isMobile ? 0.3 : 0.4) - 80,
                                    windowSize.height * (isMobile ? 0.3 : 0.4) - 120,
                                    windowSize.height * (isMobile ? 0.3 : 0.4) - 80,
                                    windowSize.height * (isMobile ? 0.3 : 0.4)
                                ],
                            }}
                            transition={{
                                opacity: { duration: 0.5 },
                                x: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
                                y: { duration: 6, repeat: Infinity, ease: 'easeInOut' }
                            }}
                            className="absolute cursor-grab active:cursor-grabbing"
                        >
                            <DenoSprite sprite="tard" animation={tardAnim} size={spriteSize} />
                        </motion.div>

                        {/* Vita - Bouncing + Draggable */}
                        <motion.div
                            drag
                            dragMomentum={false}
                            dragElastic={0.1}
                            dragConstraints={{
                                left: 0,
                                right: windowSize.width - spriteSize,
                                top: 0,
                                bottom: windowSize.height - spriteSize
                            }}
                            whileDrag={{ scale: 1.1, cursor: 'grabbing' }}
                            initial={{
                                opacity: 0,
                                x: windowSize.width * (isMobile ? 0.6 : 0.7),
                                y: windowSize.height * 0.65
                            }}
                            animate={{
                                opacity: 1,
                                x: [
                                    windowSize.width * (isMobile ? 0.6 : 0.7),
                                    windowSize.width * (isMobile ? 0.6 : 0.7) + (isMobile ? 80 : 150),
                                    windowSize.width * (isMobile ? 0.6 : 0.7) - (isMobile ? 50 : 100),
                                    windowSize.width * (isMobile ? 0.6 : 0.7)
                                ],
                                y: [
                                    windowSize.height * 0.65 - 100,
                                    windowSize.height * 0.65 + 50,
                                    windowSize.height * 0.65 - 50,
                                    windowSize.height * 0.65 - 100
                                ],
                            }}
                            transition={{
                                opacity: { duration: 0.5 },
                                x: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
                                y: { duration: 8, repeat: Infinity, ease: 'easeInOut' }
                            }}
                            className="absolute cursor-grab active:cursor-grabbing"
                        >
                            <DenoSprite sprite="vita" animation={vitaAnim} size={spriteSize} />
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </main>
    );
}
