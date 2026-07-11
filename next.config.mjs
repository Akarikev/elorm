/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    cacheComponents: true,
  },
  redirects: async () => [
    { source: "/about", destination: "/", permanent: false },
    { source: "/projects", destination: "/#work", permanent: false },
    { source: "/blog", destination: "/", permanent: false },
  ],
};

export default nextConfig;
