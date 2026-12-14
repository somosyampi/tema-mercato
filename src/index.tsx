import type { Model } from '@useyampi/storefront-core/model'
import type { Values } from '@useyampi/storefront-core/theme'
import { renderToReadableStream } from 'react-dom/server'
import fonts from '../styles/fonts.css'
import theme from '../styles/theme.css'
import { Page, PageSections } from './page'

const css = fonts + theme

const FILES: Record<string, string> = { Fraunces: 'fraunces-v38-latin.woff2', 'Young Serif': 'young-serif-v2-latin.woff2', Rubik: 'rubik-v31-latin.woff2' }

const preload = ({ font_heading = 'Fraunces', font_body = 'Rubik' }: Values) =>
  [...new Set([font_heading, font_body].map((value) => FILES[String(value).match(/^"?([^",]+)/)?.[1] ?? '']).filter(Boolean))]
    .map((file) => `</_yampi/tema/fonts/${file}>; rel=preload; as=font; type="font/woff2"; crossorigin`)
    .join(', ')

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url)
    if (pathname === '/assets/theme.css') return new Response(css, { headers: { 'content-type': 'text/css; charset=utf-8' } })
    if ((pathname !== '/render' && pathname !== '/render-section') || request.method !== 'POST') return new Response(null, { status: 404 })

    const model = await request.json<Model>()
    if (pathname === '/render-section') return new Response(await renderToReadableStream(<PageSections model={model} />), { headers: { 'content-type': 'text/html; charset=utf-8' } })
    const stream = await renderToReadableStream(<Page model={model} />)
    const link = preload(model.settings)
    return new Response(stream, { headers: { 'content-type': 'text/html; charset=utf-8', ...(link && { link }) } })
  },
} satisfies ExportedHandler
