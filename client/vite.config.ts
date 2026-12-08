import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const resolveSiteUrl = () => {
  if (process.env.VITE_SITE_URL) {
    return process.env.VITE_SITE_URL.replace(/\/+$/, '')
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`.replace(/\/+$/, '')
  }
  return 'https://m-store-six.vercel.app'
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'inject-og-site-url',
      transformIndexHtml(html) {
        const siteUrl = resolveSiteUrl()
        return html.replace(/https:\/\/m-store-six\.vercel\.app/g, siteUrl)
      },
    },
  ],
})

