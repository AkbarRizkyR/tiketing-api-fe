/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        "./components/**/*.{vue,js}",
        "./layouts/**/*.vue",
        "./pages/**/*.vue",
        "./app.vue"
    ],

    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#e6fff4',
                    100: '#b3ffe0',
                    200: '#80ffcc',
                    300: '#4dffb8',
                    400: '#1aff9f',
                    500: '#00cc7a',   // warna hijau utama di gambar
                    600: '#00995c',
                    700: '#007a49',
                    800: '#00331f',
                    900: '#001a0f'
                },

                sidebar: '#f7fdfb',
                border: '#e5e7eb'
            }
        },

        container: {
            center: true,
            padding: '1rem'
        },

        screens: {
            sm: '640px',
            md: '768px',
            lg: '1024px',
            xl: '1280px',
            '2xl': '1536px'
        }
    },

    plugins: []
}
