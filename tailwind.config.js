/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
            },
            keyframes: {
                slideUpFade: {
                    '0%': {
                        opacity: '0',
                        transform: 'translateY(100px)'
                    },
                    '100%': {
                        opacity: '1',
                        transform: 'translateY(0)'
                    },
                },
                flipIn: {
                    '0%': {
                        opacity: '0',
                        transform: 'perspective(1000px) rotateY(-90deg)',
                    },
                    '100%': {
                        opacity: '1',
                        transform: 'perspective(1000px) rotateY(0deg)',
                    },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
                    '50%': { transform: 'translateY(-20px) rotate(5deg)' },
                },
                pulseSubtle: {
                    '0%, 100%': { opacity: '0.2', transform: 'scale(1)' },
                    '50%': { opacity: '0.5', transform: 'scale(1.1)' },
                },
            },
            animation: {
                'slide-up-fade': 'slideUpFade 0.6s ease both',
                'flip-in': 'flipIn 0.8s ease both',
                'float': 'float 6s ease-in-out infinite',
                'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
            },
        },
    },
    plugins: [],
}
