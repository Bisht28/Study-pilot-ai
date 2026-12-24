/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // These load native code and worker files at run time, so they must not be bundled.
  serverExternalPackages: ['pdf-parse', 'pdfjs-dist', '@napi-rs/canvas'],
  // Note: App Router doesn't use api.bodyParser - limits are handled in route handlers
}

module.exports = nextConfig
