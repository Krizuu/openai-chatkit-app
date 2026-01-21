import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack: (config) => {
    config.resolve.alias = {
      ...(config.resolve.alias ?? {}),
    };
    return config;
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.platform.openai.com https://sentinel.openai.com https://api.openai.com",
              "style-src 'self' 'unsafe-inline' https://cdn.platform.openai.com",
              "img-src 'self' data: https: blob:",
              "font-src 'self' data: https:",
              "connect-src 'self' https://api.openai.com https://sentinel.openai.com https://cdn.platform.openai.com wss://api.openai.com",
              "frame-src 'self' https://sentinel.openai.com https://api.openai.com",
              "worker-src 'self' blob:",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
