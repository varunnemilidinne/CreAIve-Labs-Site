import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(self), microphone=(self), geolocation=(self), browsing-topics=()" },
  // Framing, base-URI and plugin lockdown only; script sources are not restricted.
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
]

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }]
  },
  // One address for Google: creaivelabs.com forwards permanently to www.creaivelabs.com.
  async redirects() {
    return [
      { source: "/:path*", has: [{ type: "host", value: "creaivelabs.com" }], destination: "https://www.creaivelabs.com/:path*", permanent: true },
      // Pages from the old agency site now live under the current product's pages.
      { source: "/services/ai-strategy", destination: "/services/business-brain", permanent: true },
      ...["predictive-inventory", "nlp-support-bot", "vision-qa", "fraud-detection"].map((slug) => ({ source: `/case-studies/${slug}`, destination: "/case-studies", permanent: true })),
      { source: "/case-studies/geo-ai-advertising", destination: "/case-studies/marketing", permanent: true },
    ]
  },
  async rewrites() {
    return [
      {
        source: "/favicon.ico",
        destination: "/favicon.svg",
      },
    ]
  },
};

export default nextConfig;
