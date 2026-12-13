import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // The items' longer texts are read from src/content/items when a page is rendered again on the server: they ship with it.
  outputFileTracingIncludes: {
    '/templates/[id]': ['./src/content/items/**/*'],
    '/vibeapps/[id]': ['./src/content/items/**/*'],
  },
}

export default nextConfig
