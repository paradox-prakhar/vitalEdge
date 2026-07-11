/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0058be',
          container: '#2170e4',
          on: '#ffffff',
          'on-container': '#fefcff',
        },
        secondary: {
          DEFAULT: '#545f73',
          container: '#d5e0f8',
        },
        tertiary: {
          DEFAULT: '#924700',
          container: '#b75b00',
        },
        surface: {
          DEFAULT: '#f7f9fb',
          bright: '#f7f9fb',
          dim: '#d8dadc',
          lowest: '#ffffff',
          low: '#f2f4f6',
          container: '#eceef0',
          high: '#e6e8ea',
          highest: '#e0e3e5',
          variant: '#e0e3e5',
          on: '#191c1e',
          'on-variant': '#424754',
        },
        error: {
          DEFAULT: '#ba1a1a',
          container: '#ffdad6',
          on: '#ffffff',
          'on-container': '#93000a',
        },
        outline: {
          DEFAULT: '#727785',
          variant: '#c2c6d6',
        }
      },
      borderRadius: {
        'sm': 4,
        'md': 8,
        'lg': 12,
        'xl': 16,
        'xxl': 20,
        'full': 9999,
      },
      spacing: {
        'xs': 8,
        'sm': 16,
        'md': 24,
        'lg': 32,
        'xl': 48,
      }
    },
  },
  plugins: [],
}
