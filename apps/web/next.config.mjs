/** @type {import('next').NextConfig} */
const cdnHostname = (() => {
  try {
    const cdnUrl = process.env.NEXT_PUBLIC_CDN_URL;
    if (!cdnUrl) return null;
    return new URL(cdnUrl).hostname;
  } catch {
    return null;
  }
})();

const SESSION_COOKIES = [
  "better-auth.session_token",
  "__Secure-better-auth.session_token",
];

const nextConfig = {
  async rewrites() {
    return {
      beforeFiles: SESSION_COOKIES.map((key) => ({
        source: "/",
        has: [{ type: "cookie", key }],
        destination: "/home",
      })),
    };
  },
  async headers() {
    return [
      {
        source: "/landing/v2/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/showreel/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=604800, stale-while-revalidate=2592000",
          },
        ],
      },
    ];
  },
  transpilePackages: ["@edward/ui"],
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  images: {
    qualities: [68, 70, 72, 75, 78, 80],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "assets.pragnyaa.in",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "edward-cdn.s3.amazonaws.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "edward-cdn.s3.us-east-1.amazonaws.com",
        pathname: "/**",
      },
      ...(cdnHostname
        ? [
            {
              protocol: "https",
              hostname: cdnHostname,
              pathname: "/**",
            },
          ]
        : []),
    ],
  },
};

export default nextConfig;
