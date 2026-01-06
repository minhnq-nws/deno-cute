import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                pixel: {
                    purple: '#7C3AED',
                    'purple-light': '#A78BFA',
                    pink: '#F43F5E',
                    'bg-dark': '#0F0F23',
                    'text-light': '#E2E8F0',
                    border: '#4C1D95',
                    cyan: '#01CDFE',
                    mint: '#05FFA1',
                },
            },
            fontFamily: {
                pixel: ['"Press Start 2P"', 'cursive'],
                terminal: ['VT323', 'monospace'],
            },
            animation: {
                'sprite-idle': 'sprite-idle 1s steps(4) infinite',
                'sprite-run': 'sprite-run 0.6s steps(6) infinite',
                'float': 'float 3s ease-in-out infinite',
                'bounce-slow': 'bounce 2s infinite',
            },
            keyframes: {
                'sprite-idle': {
                    '0%': { backgroundPosition: '0 0' },
                    '100%': { backgroundPosition: '-256px 0' },
                },
                'sprite-run': {
                    '0%': { backgroundPosition: '0 0' },
                    '100%': { backgroundPosition: '-384px 0' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
            },
        },
    },
    plugins: [],
};

export default config;
