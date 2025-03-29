/** @type {import('next').NextConfig} */
const nextConfig = {
// Enable React strict mode for highlighting potential problems
reactStrictMode: true,

// Image optimization configuration
images: {
// Enable image optimization
deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
// Set image domains that are allowed to be optimized
domains: ['images.unsplash.com', 'res.cloudinary.com', 'source.unsplash.com', 'placehold.co'],
// Path prefix for Image Optimization API
path: '/_next/image',
// Cache optimized images for 1 week (604800 seconds) for better performance
minimumCacheTTL: 604800,
// Disable static image import optimization
disableStaticImages: false,
// Enable remote patterns for external images
remotePatterns: [
{
protocol: 'https',
hostname: '**.unsplash.com',
port: '',
pathname: '/**'
},
{
protocol: 'https',
hostname: '**.cloudinary.com',
port: '',
pathname: '/**'
},
{
protocol: 'https',
hostname: 'placehold.co',
port: '',
pathname: '/**'
}
]
},

// Internationalization settings
i18n: {
// List all supported locales
locales: ['en'],
// Default locale
defaultLocale: 'en',
// Automatically detect user locale (optional)
localeDetection: false
},

// Add trailing slash to URLs for better SEO
trailingSlash: true,

// Enable compression for better performance
compress: true,

// Configure build output
output: 'standalone',

// Configure page extensions
pageExtensions: ['tsx', 'ts', 'jsx', 'js'],

// Configure webpack for additional optimizations
webpack: (config, { dev, isServer }) => {
// Add SVG support as React components
config.module.rules.push({
test: /\.svg$/,
use: ['@svgr/webpack']
});

// Optimize client-side bundles in production
if (!dev && !isServer) {
// Split chunks more aggressively for better caching
config.optimization.splitChunks = {
chunks: 'all',
cacheGroups: {
commons: {
test: /[\\/]node_modules[\\/]/,
name: 'vendors',
chunks: 'all'
}
}
};
}

return config;
},

// Enable SWC minification for faster builds
swcMinify: true,

// Configure headers for security and caching
async headers() {
return [
{
source: '/(.*)',
headers: [
{
key: 'X-Content-Type-Options',
value: 'nosniff'
},
{
key: 'X-Frame-Options',
value: 'DENY'
},
{
key: 'X-XSS-Protection',
value: '1; mode=block'
},
{
key: 'Referrer-Policy',
value: 'strict-origin-when-cross-origin'
},
{
key: 'Content-Security-Policy',
value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' *.googletagmanager.com *.google-analytics.com; style-src 'self' 'unsafe-inline' fonts.googleapis.com; img-src 'self' data: *.unsplash.com *.cloudinary.com placehold.co; font-src 'self' fonts.gstatic.com fonts.googleapis.com; connect-src 'self' *.google-analytics.com; frame-ancestors 'none';"
},
{
key: 'Permissions-Policy',
value: 'camera=(), microphone=(), geolocation=()'
}
]
},
{
source: '/static/(.*)',
headers: [
{
key: 'Cache-Control',
value: 'public, max-age=31536000, immutable'
}
]
},
{
source: '/_next/image(.*)',
headers: [
{
key: 'Cache-Control',
value: 'public, max-age=31536000, immutable'
}
]
},
{
source: '/fonts/(.*)',
headers: [
{
key: 'Cache-Control',
value: 'public, max-age=31536000, immutable'
}
]
}
];
},

// Configure redirects for SEO
async redirects() {
return [];
},

// Configure rewrites for clean URLs
async rewrites() {
return [];
},

// Enable experimental features if needed
experimental: {
// Enable scroll restoration
scrollRestoration: true
},

// Configure environment variables that should be available to the browser
env: {
NEXT_PUBLIC_SITE_NAME: 'Finexxa Cleaning Services',
NEXT_PUBLIC_SITE_URL: process.env.SITE_URL || 'https://finexxa.com',
NEXT_PUBLIC_SITE_DESCRIPTION: 'Professional cleaning services for homes and businesses'
},

// Configure TypeScript checking during build
typescript: {
// Ignore TypeScript errors in production build
ignoreBuildErrors: false
},

// Configure ESLint checking during build
eslint: {
// Ignore ESLint errors in production build
ignoreDuringBuilds: false
}
};

module.exports = nextConfig;
