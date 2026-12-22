import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Canonical URL, social tags, robots.txt and sitemap.xml are generated from the site URL.
// Set VITE_SITE_URL for a custom domain; on Vercel the production domain is used otherwise.
function seo(site) {
  const paths = ['/', '/work/jb-drone-technologies', '/work/bs-electrical', '/work/kumbakonam-electrical']
  return {
    name: 'frame5-seo',
    transformIndexHtml: (html) =>
      site
        ? html.replaceAll('%SITE%', site)
        : html.replace(/^.*(rel="canonical"|property="og:url").*\n/gm, '').replaceAll('%SITE%', ''),
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ''}` })
      if (!site) return this.warn('No site URL set: sitemap.xml and canonical tags were skipped.')
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${site}${p}</loc></url>`).join('\n')}\n</urlset>\n` })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const host = env.VERCEL_PROJECT_PRODUCTION_URL
  const site = (env.VITE_SITE_URL || (host ? `https://${host}` : '')).replace(/\/$/, '')
  return { plugins: [react(), seo(site)] }
})
