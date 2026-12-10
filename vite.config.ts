import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

/**
 * Third-party libraries split into their own long-lived files. They change far
 * less often than the site's own code, so browsers keep them cached across
 * deploys. Groups are matched in order; the first match wins.
 */
const VENDOR_GROUPS = [
  { name: "react", test: /node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom|cookie|set-cookie-parser)[\\/]/ },
  { name: "chakra", test: /node_modules[\\/](@chakra-ui|@emotion|@popperjs|@zag-js|react-remove-scroll|react-focus-lock|focus-lock|react-fast-compare|framesync|aria-hidden|color2k|copy-to-clipboard)[\\/]/ },
  { name: "motion", test: /node_modules[\\/](framer-motion|motion-dom|motion-utils|lenis)[\\/]/ },
  { name: "i18n", test: /node_modules[\\/](i18next|react-i18next|html-parse-stringify|void-elements)[\\/]/ },
  { name: "vendor", test: /node_modules[\\/]/ }
];

/** Vite configuration for the React frontend application. */
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  },
  preview: {
    port: 5173
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: VENDOR_GROUPS
        }
      }
    }
  }
});
