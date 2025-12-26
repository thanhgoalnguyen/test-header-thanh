/** @type {import("tailwindcss").Config} */
module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
		fontFamily: {
			roboto: ['Roboto', 'ui-sans-serif', 'system-ui'],
		},
		backgroundImage: {
        	"header-gradient": "linear-gradient(90deg, #F8E889 0%, #E4B764 100%)",
			"gold-text": "linear-gradient(180deg, #F8E889 0%, #E4B764 100%)",
			"gold-text-2": "linear-gradient(180deg, #E4B764 0%, #E4B764 100%)",
			"dark-gradient": "linear-gradient(180deg, #5C5C5C 0%, #000000 100%)",
			"white-gradient": "linear-gradient(180deg, #FFFFFF 0%, #F4F5F7 100%)",
			"red-gradient": "linear-gradient(180deg, #FF6761 0%, #FF1D1D 100%)"
      	},
		colors: {
			neutral: {
				100: "#FFFFFF0D",
				200: "#FFFFFF66",
				300: "#FFFFFF1A"
			},
			dark: {
				100: "#1A1A1A",
				200: "#00000017",
				300: "#0000000D",
				400: "#0000001A"
			},
			gold: {
				100: "#F8E889"
			},
			yellow: {
				100: "#F8E889",
				200: "#E4B764"
			}
		}
	},
  },
  plugins: [],
}