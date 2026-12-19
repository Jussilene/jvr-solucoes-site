import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import Mark from "@/components/site/Mark"
import { contactLink } from "@/lib/contact"

/** Convite final, com o símbolo da marca ao fundo. */
export default function ContactBand({ necessidade, assunto }: { necessidade?: string; assunto?: string }) {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#12305f] text-white">
      <Mark className="absolute -right-[12%] top-8 hidden w-[42rem] opacity-60 lg:block" />
      <div className="wrap relative py-20 lg:py-32">
        <h2 className="display max-w-2xl">Seu desafio. Nossa engenharia.</h2>
        <p className="lead mt-6 !max-w-xl text-[#d3e0f4]">Você não precisa conhecer a tecnologia ideal. Conte o que acontece hoje e nós avaliamos as possibilidades.</p>
        <Link to={contactLink({ necessidade, assunto })} className="btn btn-gold mt-9">
          Conte-nos seu desafio
          <ArrowRight className="go" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
