import LegalPage from "@/components/site/LegalPage"
import { cookies } from "@/content/legal/cookies"

export default function PoliticaDeCookies() {
  return (
    <LegalPage doc={cookies}>
      <section id="preferencias" className="mt-10 rounded-xl border border-line bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-medium">Preferências de cookies</h2>
        <p className="mt-3 leading-relaxed">Não há nada para ativar ou desativar: este site não grava cookies no seu navegador. Se cookies opcionais forem adotados, os controles aparecerão aqui.</p>
      </section>
    </LegalPage>
  )
}
