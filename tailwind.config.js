/** @type {import('tailwindcss').Config} */

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./resources/**/*.blade.php",
        "./resources/**/*.js",
        "./resources/**/*.vue",
    ],

    theme: {
        extend: {
            fontFamily: {
                poppins: ["Poppins", "sans-serif"],
            },

            animation: {
                "spin-slow": "spin 3s linear infinite",
            },

            transitionTimingFunction: {
                smooth: "cubic-bezier(.22, 1, .36, 1)",
            },

            borderRadius: {
                "4xl": "2rem",
            },
        },
    },

    plugins: [],
};
