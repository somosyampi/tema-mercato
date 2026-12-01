import type { AnchorHTMLAttributes } from 'react'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string | URL; prefetch?: boolean | null; replace?: boolean; scroll?: boolean }

// ponytail: o pacote ainda escreve as rotas do headless-store; aqui viram as da loja, até ele receber as rotas do núcleo.
const storeRoute = (href: string) =>
  href
    .replace(/^\/produto\/([^/?#]+)/, '/$1/p')
    .replace(/^\/colecao\/([^/?#]+)/, '/$1/l')
    .replace(/^\/promocao\//, '/promocoes/')
    .replace(/^\/categoria\//, '/')

export default function Link({ href, prefetch, replace, scroll, ...rest }: Props) {
  return <a href={storeRoute(String(href))} {...rest} />
}
