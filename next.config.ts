import type {NextConfig} from 'next';
const securityHeaders=[{key:'X-Content-Type-Options',value:'nosniff'},{key:'X-Frame-Options',value:'DENY'},{key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},{key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'},{key:'Strict-Transport-Security',value:'max-age=31536000'},{key:'Cross-Origin-Opener-Policy',value:'same-origin'},{key:'X-Permitted-Cross-Domain-Policies',value:'none'}];
const assetHeaders=[{key:'Cache-Control',value:'public, max-age=3600, stale-while-revalidate=86400'}];
const config:NextConfig={poweredByHeader:false,images:{formats:['image/avif','image/webp'],minimumCacheTTL:2678400},async headers(){return [{source:'/(.*)',headers:securityHeaders},{source:'/images/:path*',headers:assetHeaders}]}};
export default config;
