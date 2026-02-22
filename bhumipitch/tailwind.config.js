/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#3F6B57', // Earth Green
                    light: '#547A68',
                    lighter: '#6E8F7E',
                    dark: '#2C4B3D',
                },
                secondary: {
                    DEFAULT: '#F59E0B', // Verification/Amber
                },
                bg: {
                    eco: '#F9FAFB', // Light eco white
                    surface: '#FFFFFF',
                    glass: 'rgba(255, 255, 255, 0.7)',
                },
                text: {
                    primary: '#0F172A',
                    secondary: '#64748B',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Space Grotesk', 'sans-serif'],
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'hero-pattern': "url('/assets/hero-bg.svg')", // Placeholder if needed
            }
        },
    },
    plugins: [],
}
