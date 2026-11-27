/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.kbncollege.ac.in" },
      { protocol: "https", hostname: "img.youtube.com" },
    ],
  },
};
export default nextConfig;
