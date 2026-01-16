module.exports = {
  plugins: {
    "postcss-px-to-viewport": {
      viewportWidth: 375,
      unitPrecision: 5,
      propList: ["*", "!font-size", "!font", "!border-radius", "!line-height"],
      viewportUnit: "vw",
      selectorBlackList: [
        ":root",
        "van-",
        "authorize-actions",
        "text-action",
        "action-button",
        "status-icon--rejected"
      ],
      minPixelValue: 1,
      mediaQuery: false
    }
  }
};
