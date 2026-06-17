/** Global styles for the application. This can be used to reset default browser styles or apply global styles across the app. */
export const styles = {
  global: {
    body: {
      bg: "brand.bg",
      color: "text.primary"
    },
    "*:focus-visible": {
      outline: "none !important",
      boxShadow: "none !important"
    },
    "::selection": {
      background: "#FF4925",
      color: "#ffffff"
    }
  }
};
