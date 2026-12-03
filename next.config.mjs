/** @type {import('next').NextConfig} */
const nextConfig = {
  // Spam URLs (?a=..., .php, admin paths) are answered with 410 in src/middleware.js
  // Closed branches (see CLOSED_BRANCH_IDS in src/app/data/branches.js)
  async redirects() {
    return [
      { source: '/branch/Jizan_Branch', destination: '/contact', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      // .jfif is plain JPEG, but hosts serve it as application/octet-stream
      {
        source: '/:path*.jfif',
        headers: [{ key: 'Content-Type', value: 'image/jpeg' }],
      },
    ];
  },
};

export default nextConfig;
