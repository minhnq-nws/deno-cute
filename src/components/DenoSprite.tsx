'use client';

import { CSSProperties } from 'react';

interface DenoSpriteProps {
    sprite: 'doux' | 'mort' | 'tard' | 'vita';
    animation?: 'idle' | 'run';
    size?: number;
    className?: string;
}

export default function DenoSprite({
    sprite,
    animation = 'idle',
    size = 64,
    className = ''
}: DenoSpriteProps) {
    // Use individual tile images
    // idle: tiles 0-3, run: tiles 8-13
    const startFrame = animation === 'idle' ? 0 : 8;
    const frameCount = animation === 'idle' ? 4 : 6;

    const spriteStyle: CSSProperties = {
        width: `${size}px`,
        height: `${size}px`,
        backgroundSize: 'contain',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        // Set initial frame
        backgroundImage: `url(/sprites/${sprite}/tile${String(startFrame).padStart(3, '0')}.png)`,
    };

    // Generate CSS animation name dynamically
    const animationName = `sprite-${sprite}-${animation}`;

    return (
        <>
            <style jsx>{`
                @keyframes ${animationName} {
                    ${Array.from({ length: frameCount }).map((_, i) => {
                const frame = startFrame + i;
                const percent = (i / frameCount) * 100;
                return `${percent}% { background-image: url(/sprites/${sprite}/tile${String(frame).padStart(3, '0')}.png); }`;
            }).join('\n')}
                }
                .sprite-${sprite}-${animation} {
                    animation: ${animationName} ${animation === 'idle' ? '1s' : '0.6s'} steps(1) infinite;
                }
            `}</style>
            <div
                className={`sprite-${sprite}-${animation} ${className}`}
                style={spriteStyle}
                aria-label={`${sprite} character ${animation} animation`}
            />
        </>
    );
}
