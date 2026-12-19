import { Suspense, useEffect, useRef } from "react"
import { Outlet, useLocation } from "react-router-dom"
import Footer from "@/components/site/Footer"
import Header from "@/components/site/Header"
import { pageUrl, seoFor } from "@/content/seo"

function setTag(selector: string, attribute: string, value: string) {
  document.querySelector(selector)?.setAttribute(attribute, value)
}

export default function Layout() {
  // A chave muda a cada clique: um link para a página atual também volta ao ponto certo.
  const { pathname, hash, key } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const firstPage = useRef(true)

  useEffect(() => {
    const seo = seoFor(pathname)
    document.title = seo.title
    setTag('meta[name="description"]', "content", seo.description)
    setTag('meta[name="robots"]', "content", seo.noindex ? "noindex" : "index, follow")
    setTag('meta[property="og:title"]', "content", seo.title)
    setTag('meta[property="og:description"]', "content", seo.description)
    setTag('meta[property="og:url"]', "content", pageUrl(pathname))
    setTag('link[rel="canonical"]', "href", pageUrl(pathname))
    // Leitores de tela continuam a partir do conteúdo da página nova.
    if (!firstPage.current) mainRef.current?.focus({ preventScroll: true })
    firstPage.current = false
  }, [pathname])

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    // A página pode ainda estar sendo carregada: espera o trecho existir.
    let frame = 0
    const limit = performance.now() + 4000
    const seek = () => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (target) target.scrollIntoView()
      else if (performance.now() < limit) frame = requestAnimationFrame(seek)
    }
    seek()
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, key])

  return (
    <div className="min-h-screen bg-navy text-white">
      <a href="#conteudo" onClick={(e) => { e.preventDefault(); mainRef.current?.focus() }} className="btn btn-gold fixed left-4 top-4 z-[60] -translate-y-24 focus:translate-y-0">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" ref={mainRef} tabIndex={-1} className="outline-none">
        <Suspense fallback={<div role="status" className="grid min-h-screen place-items-center text-soft">Carregando</div>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
