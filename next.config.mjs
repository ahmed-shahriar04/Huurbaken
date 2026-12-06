/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow flexible development origins, defaulting to localhost and common LAN patterns
  // Can be extended via NEXT_ALLOWED_DEV_ORIGINS env var (comma-separated)
  allowedDevOrigins: [
    'localhost',
    '127.0.0.1',
    ...(process.env.NEXT_ALLOWED_DEV_ORIGINS?.split(',') || ['192.168.0.107'])
  ],
  
  // These are standard Next.js features, enabled by default in recent versions.
  // Including them explicitly is fine, but they aren't 'experimental' flags anymore.
  // They should be safe for Netlify build.
  
  // Turbopack configuration
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
