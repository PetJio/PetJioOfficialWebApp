/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{js,ts,jsx,tsx}', 'node_modules/flowbite-react/**/*.{js,jsx,ts,tsx}'],
    theme: {
        extend: {
            fontFamily: {
                poppins: ['Poppins'],
                'DM-Serif-Display': ['DM Serif Display'],
            },
        },
    },
    plugins: [require('flowbite/plugin')],
};
