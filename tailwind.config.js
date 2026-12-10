// tailwind.config.js
// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#292929", // 主色
        secondary: "#686868", // 次要色
        background: "#faf9f7", // 暖白背景
        card: "#0F0F15", // 卡片背景
        text: "#292929", // 正文颜色
        bg: "#08080B",
        fg: "#E4E4EC",
        fg2: "#C5C5CD",
        mute: "#8B8B9D",
        acc: "#A9A6D6",
      },
      fontFamily: {
        sans: ["Sora", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"], // 等宽字体
      },
      borderColor: {
        hl: "rgba(228,228,236,0.12)",
        hl2: "rgba(228,228,236,0.28)",
      },
    },
  },
  plugins: [],
};
