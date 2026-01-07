module.exports = {
  content: ["./public/index.html", "./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        Neutral_1: "hsl(243, 96%, 9%)",
        Neutral_2: "hsl(243, 27%, 20%)",
        Neutral_3: "hsl(243, 23%, 24%)",
        Neutral_4: "hsl(243, 23%, 30%)",
        Neutral_5: "hsl(240, 6%, 70%)",
        Neutral_6: "hsl(250, 6%, 84%)",
        Neutral_7: "hsl(0, 0%, 100%)",
        Orange: "hsl(28, 100%, 52%)",
        Blue_2: "hsl(233, 67%, 56%)",
        Blue_1: "hsl(248, 70%, 36%)",
      },
    },
    screens: {
      xl: { max: "1279px" },
      lg: { max: "1023px" },
      md: { max: "767px" },
      sm: { max: "639px" },
    },
  },
};
