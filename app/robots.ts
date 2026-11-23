import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://www.mysair.es'

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin',
          '/admin/',
          '/admin-login',
          '/api/',
          '/software/mysdraw',
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
