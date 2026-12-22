
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  presets: [require("nativewind/preset")],

  // Required so the theme can be switched manually (setColorScheme) from the app
  darkMode: "class",

  theme: {
    extend: {
      colors: {
        // TEXT COLORS
        100: "var(--text-100)",
        "100-light": "var(--text-100-light)",
        200: "var(--text-200)",
        300: "var(--text-300)",
        static: "var(--text-static)",
        inverted: "var(--text-inverted)",
        "inverted-v2": "var(--text-inverted-v2)",

        // SOLID COLORS
        white: "var(--white)",
        black: "var(--black)",

        // DEFAULT COLORS
        default: {
          50: "var(--default-50)",
          100: "var(--default-100)",
          200: "var(--default-200)",
          300: "var(--default-300)",
          400: "var(--default-400)",
          500: "var(--default-500)",
          600: "var(--default-600)",
          700: "var(--default-700)",
          800: "var(--default-800)",
          900: "var(--default-900)",
        },

        // SUCCESS COLORS
        success: {
          50: "var(--success-50)",
          100: "var(--success-100)",
          200: "var(--success-200)",
          300: "var(--success-300)",
          400: "var(--success-400)",
          500: "var(--success-500)",
          600: "var(--success-600)",
          700: "var(--success-700)",
          800: "var(--success-800)",
          900: "var(--success-900)",
        },

        // WARNING COLORS
        warning: {
          50: "var(--warning-50)",
          100: "var(--warning-100)",
          200: "var(--warning-200)",
          300: "var(--warning-300)",
          400: "var(--warning-400)",
          500: "var(--warning-500)",
          600: "var(--warning-600)",
          700: "var(--warning-700)",
          800: "var(--warning-800)",
          900: "var(--warning-900)",
        },

        // DANGER COLORS
        danger: {
          50: "var(--danger-50)",
          100: "var(--danger-100)",
          200: "var(--danger-200)",
          300: "var(--danger-300)",
          400: "var(--danger-400)",
          500: "var(--danger-500)",
          600: "var(--danger-600)",
          700: "var(--danger-700)",
          800: "var(--danger-800)",
          900: "var(--danger-900)",
        },

        // TRANSPARENT COLORS
        "default-light": {
          100: "var(--default-light-100)",
          200: "var(--default-light-200)",
        },
        "default-dark": {
          100: "var(--default-dark-100)",
          200: "var(--default-dark-200)",
        },

        "success-light": {
          100: "var(--success-light-100)",
          200: "var(--success-light-200)",
        },
        "success-dark": {
          100: "var(--success-dark-100)",
          200: "var(--success-dark-200)",
        },

        "warning-light": {
          100: "var(--warning-light-100)",
          200: "var(--warning-light-200)",
        },
        "warning-dark": {
          100: "var(--warning-dark-100)",
          200: "var(--warning-dark-200)",
        },

        "danger-light": {
          100: "var(--danger-light-100)",
          200: "var(--danger-light-200)",
        },
        "danger-dark": {
          100: "var(--danger-dark-100)",
          200: "var(--danger-dark-200)",
        },
      },

      // BORDER COLORS
      borderColor: {
        100: "var(--border-100)",
        "200-input": "var(--border-200-input)",
        "300-tiny": "var(--border-300-tiny)",
      },

      // BACKGROUND COLORS
      backgroundColor: {
        base: "var(--bg-base)",
        100: "var(--bg-100)",
        200: "var(--bg-200)",
        300: "var(--bg-300)",
        400: "var(--bg-400)",
        white: "var(--bg-white)",
        black: "var(--bg-black)",
      },
    },
  },

  plugins: [],
};
