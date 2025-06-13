// next.config.mjs
import { createRequire } from "module";
const require = createRequire(import.meta.url);

const nextConfig = {
  reactStrictMode: true,
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: [
        {
          loader: require.resolve("@svgr/webpack"),
          options: {
            icon: true,
          },
        },
      ],
    });
    return config;
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
        port: "",
        pathname: "/v0/b/zippypay-test.appspot.com/o/**",
      },
      {
        protocol: "https",
        hostname: "branddrive-assets.s3.us-east-2.amazonaws.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "branddrive-assets.s3.us-east-2.amazonaws.com.Pocketfood",
        port: "",
        pathname: "/product-images/**",
      },
      {
        protocol: "https",
        hostname: "branddrive-prod-assets.s3.eu-west-3.amazonaws.com",
        port: "",
        pathname: "/pocketfood/product-images/**",
      },
      {
        protocol: "https",
        hostname: "branddrive-prod-assets.s3.eu-west-3.amazonaws.com",
        port: "",
        pathname: "/pocketfood/product-images/**",
      },
    ],
    // domains: ["encrypted-tbn0.gstatic.com"],
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/auth/login",
        permanent: true,
      },
      {
        source: "/auth",
        destination: "/auth/login",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
