const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'vgyhafvrxzdeirbanerk.supabase.co',
      },
    ],
  },
};

export default nextConfig;
