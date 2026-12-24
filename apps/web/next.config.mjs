import { withSentryConfig } from "@sentry/nextjs";
/** @type {import('next').NextConfig} */
const cdnHostname = (() => {
  try {
    const cdnUrl =
      process.env.NEXT_PUBLIC_CDN_URL || process.env.NEXT_PUBLIC_ASSETS_URL;
    if (!cdnUrl) return null;
    return new URL(cdnUrl).hostname;
  } catch {
    return null;
  }
})();

const SENTRY_SAAS_HOST_REGEX = /^o\d+\.ingest(?:\.[a-z]{2})?\.sentry\.io$/;
const NUMERIC_PROJECT_ID_REGEX = /^\d+$/;

function hasValidSentryTunnelDsn(rawDsn) {
  if (!rawDsn) {
    return false;
  }

  try {
    const parsed = new URL(rawDsn);
    if (!parsed.username || !SENTRY_SAAS_HOST_REGEX.test(parsed.host)) {
      return false;
    }

    const pathSegments = parsed.pathname.split("/").filter(Boolean);
    const projectId = pathSegments[pathSegments.length - 1] ?? "";
    return NUMERIC_PROJECT_ID_REGEX.test(projectId);
  } catch {
    return false;
  }
}

const hasValidSentryTunnel = hasValidSentryTunnelDsn(
  process.env.NEXT_PUBLIC_SENTRY_DSN,
);

if (process.env.NEXT_PUBLIC_SENTRY_DSN && !hasValidSentryTunnel) {
  console.warn(
    "[Sentry] NEXT_PUBLIC_SENTRY_DSN is invalid for tunnel routing. Disabled /monitoring tunnel to prevent ProjectId rejections.",
  );
}

const SESSION_COOKIES = [
  "better-auth.session_token",
  "__Secure-better-auth.session_token",
];

function cacheHeaders(value) {
  return ["Cache-Control", "CDN-Cache-Control", "Vercel-CDN-Cache-Control"].map(
    (key) => ({ key, value }),
  );
}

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
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.edwardd.app" }],
        destination: "https://edwardd.app/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Public responses must not be stored. Versioned Next.js assets
        // retain their normal cache policy.
        source: "/:path((?!_next/static|_next/image).*)",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store",
          },
          { key: "CDN-Cache-Control", value: "no-store" },
          { key: "Vercel-CDN-Cache-Control", value: "no-store" },
        ],
      },
      {
        source: "/landing/v2/:path*",
        headers: cacheHeaders("public, max-age=31536000, immutable"),
      },
      {
        source: "/showreel/:path*",
        headers: cacheHeaders(
          "public, max-age=604800, stale-while-revalidate=2592000",
        ),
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

export default withSentryConfig(nextConfig, {
  org: "pragnya-7w",
  project: "edward-web",
  silent: !process.env.CI,
  widenClientFileUpload: true,
  tunnelRoute: hasValidSentryTunnel ? "/monitoring" : undefined,

  webpack: {
    automaticVercelMonitors: true,
    treeshake: {
      removeDebugLogging: true,
    },
  },
});
