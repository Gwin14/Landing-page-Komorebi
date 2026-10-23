import type { NextConfig } from "next";
const config: NextConfig = {
  images: { unoptimized: true },
  devIndicators: false,
  // The iPhone waitlist was replaced by the public TestFlight beta.
  async redirects() {
    return [
      { source: "/lista-de-espera", destination: "/beta", permanent: true },
      { source: "/:locale(pt|en|ja|de|es|fr)/lista-de-espera", destination: "/:locale/beta", permanent: true },
    ];
  },
};
export default config;
