import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Paddle.js loads from cdn.paddle.com and opens checkout in a *.paddle.com frame.
// Turnstile (the bot check on signup) loads its script and frame from Cloudflare.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://cdn.paddle.com https://challenges.cloudflare.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https://cdn.paddle.com",
  "img-src 'self' data: blob: https://api.dicebear.com https://*.paddle.com",
  "font-src 'self' data:",
  "connect-src 'self' https://*.paddle.com",
  "frame-src https://*.paddle.com https://challenges.cloudflare.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value:
      'camera=(), microphone=(), geolocation=(), payment=(self "https://buy.paddle.com" "https://sandbox-buy.paddle.com")',
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Fixed at build time, so the code knows which host it runs on.
  env: {
    ON_NETLIFY: process.env.NETLIFY === "true" ? "1" : "",
    ON_VERCEL: process.env.VERCEL === "1" ? "1" : "",
  },
  images: {
    // Only this project's blog images. The optimizer is public, and anyone can
    // host files on cdn.sanity.io under their own project. Avatars from
    // api.dicebear.com are rendered unoptimized, so they don't need an entry.
    remotePatterns: process.env.SANITY_PROJECT_ID
      ? [
          {
            protocol: "https",
            hostname: "cdn.sanity.io",
            pathname: `/images/${process.env.SANITY_PROJECT_ID}/**`,
          },
        ]
      : [],
  },
  // Pages from the old Remix marketing site.
  async redirects() {
    return [
      { source: "/pricing", destination: "/#pricing", permanent: true },
      { source: "/waitlist", destination: "/register", permanent: true },
      { source: "/about", destination: "/", permanent: true },
      { source: "/contact", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  turbopack: {
    rules: {
      "*.svg": {
        loaders: [
          {
            loader: "@svgr/webpack",
            options: {
              icon: true,
            },
          },
        ],
        as: "*.js",
      },
    },
  },
};

export default nextConfig;
