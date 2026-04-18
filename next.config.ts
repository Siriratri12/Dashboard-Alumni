/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // ระงับการตรวจ ESLint ในขั้นตอนการ Build
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
