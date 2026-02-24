import type { NextConfig } from "next";
 
const nextConfig = {
  logging: {
    fetches: {
      fullUrl: true, // shows full fetch URL in terminal
    },
  },
   images: {
    domains: ["picsum.photos"],
  },
}

const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
})


module.exports = nextConfig
module.exports = withBundleAnalyzer(nextConfig)  