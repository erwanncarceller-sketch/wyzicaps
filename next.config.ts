import type { NextConfig } from "next";

const isDevelopment = process.env.NODE_ENV === "development";

// CSP par allowlist : un nonce impose un rendu dynamique, incompatible avec les pages statiques du gabarit.
// 'unsafe-inline' reste donc nécessaire pour les scripts et styles injectés par Next ; tout le reste est restreint.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""} www.googletagmanager.com www.googleadservices.com googleads.g.doubleclick.net connect.facebook.net`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: cdn.sanity.io www.google.com www.google.fr www.google.de www.google.co.uk www.googleadservices.com googleads.g.doubleclick.net pagead2.googlesyndication.com ad.doubleclick.net www.googletagmanager.com google-analytics.com *.google-analytics.com analytics.google.com *.analytics.google.com www.facebook.com",
  "media-src 'self'",
  "font-src 'self'",
  `connect-src 'self'${isDevelopment ? " ws: wss:" : ""} www.googletagmanager.com google-analytics.com *.google-analytics.com analytics.google.com *.analytics.google.com stats.g.doubleclick.net www.google.com www.googleadservices.com googleads.g.doubleclick.net pagead2.googlesyndication.com ad.doubleclick.net www.facebook.com connect.facebook.net`,
  "frame-src 'self' bid.g.doubleclick.net td.doubleclick.net www.googletagmanager.com www.facebook.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' www.facebook.com",
  "frame-ancestors 'none'"
].join("; ");

// Sanity Studio (/studio) requiert les API et CDN Sanity + unsafe-eval pour le bundle Studio.
const studioContentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' sanity.io core.sanity-cdn.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: cdn.sanity.io sanity.io *.sanity.io lh3.googleusercontent.com avatars.githubusercontent.com",
  "media-src 'self' cdn.sanity.io",
  "font-src 'self' data: design-system-static.sanity.io",
  `connect-src 'self' api.sanity.io *.api.sanity.io apicdn.sanity.io *.apicdn.sanity.io sanity.io *.sanity.io sanity-cdn.com *.sanity-cdn.com cdn.sanity.io wss://*.api.sanity.io${isDevelopment ? " ws: wss:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'"
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
];

const nextConfig: NextConfig = {
  ...(isDevelopment ? { allowedDevOrigins: ["192.168.1.41", "*.local"] } : {}),
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }]
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/studio/:path*",
        headers: [{ key: "Content-Security-Policy", value: studioContentSecurityPolicy }]
      },
      {
        source: "/products/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000" }]
      },
      {
        source: "/fan-art/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000" }]
      }
    ];
  }
};

export default nextConfig;
