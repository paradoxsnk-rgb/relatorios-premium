import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel lida com o deploy automaticamente, não precisa de output: 'export'
  // Mas se quiser estático puro, descomente:
  // output: 'export',
  // distDir: 'dist',
};

export default nextConfig;
