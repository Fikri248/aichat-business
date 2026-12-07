module.exports = {
    content: ['./index.html', './script.js'],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: '#10a27e',
                'primary-dark': '#0d8a6a',
                'background-light': '#ffffff',
                'background-subtle': '#f9fafb',
                'background-dark': '#11211d',
                'text-main': '#0e1b18',
                'text-sub': '#4b5563',
            },
            fontFamily: {
                display: ['Inter', 'sans-serif'],
                body: ['Inter', 'sans-serif'],
            },
            boxShadow: {
                soft: '0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -1px rgba(0, 0, 0, 0.02)',
                glow: '0 0 15px rgba(16, 162, 126, 0.3)',
            },
        },
    },
    plugins: [require('@tailwindcss/forms'), require('@tailwindcss/container-queries')],
};
