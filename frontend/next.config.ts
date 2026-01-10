import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimización de fuentes para evitar warnings de preload
  optimizeFonts: true,
  // Configuración para reducir warnings de recursos precargados
  experimental: {
    optimizePackageImports: ['lucide-react', '@radix-ui/react-icons'],
  },
  // Headers para mejorar el manejo de recursos estáticos
  async headers() {
    return [
      {
        source: '/next/static/media/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  // Reducir warnings de preload en desarrollo
  ...(process.env.NODE_ENV === 'development' && {
    logging: {
      fetches: {
        fullUrl: false,
      },
    },
  }),
};

export default nextConfig;
