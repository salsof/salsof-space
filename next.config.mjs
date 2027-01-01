const nextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  async redirects() {
    return [{ source: "/", destination: "/demo/index.html", permanent: false }];
  }
};

export default nextConfig;
