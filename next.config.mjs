/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // three / drei ship ESM that Next should transpile for the client bundle
  transpilePackages: ["three"],
  async headers() {
    return [
      {
        // GLB files are content-addressed by name in git; cache them hard on Vercel
        source: "/models/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
