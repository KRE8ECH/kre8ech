/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV === "development";
const certDevApiOrigin = (process.env.CERT_DEV_API_ORIGIN || "http://127.0.0.1:8788").replace(/\/+$/, "");

const nextConfig = {
  reactStrictMode: true,
  output: "export",
  images: {
    unoptimized: true
  },
  ...(isDev
    ? {
        async rewrites() {
          return [
            {
              source: "/api/:path*",
              destination: `${certDevApiOrigin}/api/:path*`
            }
          ];
        }
      }
    : {})
};

export default nextConfig;
