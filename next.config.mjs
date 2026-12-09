/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'sdkizhxslnydyhtqaxjh.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/imagenes/**',
      }
    ]
  },
  reactCompiler: true,
};

export default nextConfig;
