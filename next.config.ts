import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "covers.openlibrary.org",
                 
            },
            {
                protocol: 'https', 
                hostname: '90use9v0qowhx1b2.public.blob.vercel-storage.com',
            }
           
        ],
    }
};

export default nextConfig;
