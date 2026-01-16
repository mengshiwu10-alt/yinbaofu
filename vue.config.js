module.exports = {
  publicPath: process.env.NODE_ENV === "production" ? "./" : "/",
  productionSourceMap: false,
  css: {
    loaderOptions: {
      less: {
        lessOptions: {
          javascriptEnabled: true,
          modifyVars: {
            blue: "#2878FF",
            "button-default-color": "#ffffff",
            "button-default-background-color": "#2878FF",
            "button-default-border-color": "#2878FF",
            "button-border-radius": "4px",
            "button-mini-height": "40px",
            "button-small-height": "40px",
            "button-default-height": "40px",
            "button-large-height": "40px",
            "button-mini-font-size": "15px",
            "button-small-font-size": "15px",
            "button-default-font-size": "15px",
            "button-normal-font-size": "15px",
            "button-primary-background-color": "#2878FF",
            "button-primary-border-color": "#2878FF",
            "button-info-background-color": "#2878FF",
            "button-info-border-color": "#2878FF",

            "cell-text-color": "#3E3E3E",
            "cell-value-color": "#3E3E3E",
            "field-label-color": "#3E3E3E",
            "field-input-text-color": "#3E3E3E"
          }
        }
      }
    }
  }
};
