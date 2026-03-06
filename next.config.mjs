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
        hostname: "lh3.googleusercontent.com",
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
        hostname: "example.com",
        port: "",
        pathname: "/images/**",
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
  env: {
    NEXT_PUBLIC_FIREBASE_API_KEY: "AIzaSyCsSc_v89tPwVvBPJeJBhgIkRxB3yvTBu8",
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: "pocketfood-v2-web.firebaseapp.com",
    NEXT_PUBLIC_FIREBASE_PROJECTID: "pocketfood-v2-web",
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET:
      "pocketfood-v2-web.firebasestorage.app",
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: "433972307596",
    NEXT_PUBLIC_FIREBASE_APP_ID: "1:433972307596:web:337cd98543a0bf7181fda9",
    NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID: "G-NM7BBJCXRQ",
  },
};

export default nextConfig;
