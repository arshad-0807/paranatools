// // /** @type {import('next').NextConfig} */
// // const nextConfig = {};

// // export default nextConfig;
// // next.config.js
// /** @type {import('next').NextConfig} */
// const nextConfig = {
//     output: 'export',
// };

// module.exports = nextConfig;




// /** @type {import('next').NextConfig} */
// const nextConfig = {
//     // No output: 'export' — allows server mode
// };

// module.exports = nextConfig;



// /** @type {import('next').NextConfig} */
// const nextConfig = {
//     output: 'export',
//     images: {
//         domains: ['paranatools.com'], // allow images from this domain
//     },
//     async rewrites() {
//         return [
//             {
//                 source: '/api/:path*',
//                 destination: 'https://paranatools.com/api/:path*', // Proxy to actual API
//             },
//         ];
//     },
// };

// module.exports = nextConfig;
/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    images: {
        domains: ['paranatools.com'],
    },
};

module.exports = nextConfig;
