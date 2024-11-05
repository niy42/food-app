// next.config.mjs
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

const nextConfig = {
  reactStrictMode: true,
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: [
        {
          loader: require.resolve('@svgr/webpack'),
          options: {
            icon: true,
          },
        },
      ],
    });
    return config;
  },
  experimental: {
    missingSuspenseWithCSRBailout: false,
  },
  images: {
    domains: ['encrypted-tbn0.gstatic.com'],
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/auth/register",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
