/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,

  images: {
    unoptimized: true,
    domains: ["images.unsplash.com"],
  },

  output: "export",

};

export default nextConfig;
