const assets = ["img", "sound", "fonts"];

const nextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  async redirects() {
    return [{ source: "/demo/index.html", destination: "/", permanent: false }];
  },
  async rewrites() {
    return assets.map((folder) => ({ source: `/rooms/${folder}/:path*`, destination: `/demo/${folder}/:path*` }));
  }
};

export default nextConfig;
