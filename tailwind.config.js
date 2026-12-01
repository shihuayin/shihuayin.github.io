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
        card: "#ffffff", // 卡片背景
        text: "#292929", // 正文颜色
      },
      fontFamily: {
        mono: ["Roboto Mono", "monospace"], // 等宽字体
      },
    },
  },
  plugins: [],
};
