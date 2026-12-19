import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react"
import { Mail, MapPin, MessageCircle } from "lucide-react"
import { Link, useSearchParams } from "react-router-dom"
import { needs } from "@/content/needs"
import { segments } from "@/content/solutions"
import { EMAIL, PHONE_LABEL, whatsappUrl } from "@/lib/contact"
import { submitLead, type Lead } from "@/lib/lead"

type Errors = Partial<Record<keyof Lead | "privacy", string>>
const deadlines = ["O quanto antes", "Em até 3 meses", "De 3 a 6 meses", "Sem prazo definido"]
const budgets = ["Ainda não definido", "Até R$ 5 mil", "De R$ 5 mil a R$ 15 mil", "De R$ 15 mil a R$ 50 mil", "Acima de R$ 50 mil"]
/** Intervalo mínimo entre envios e tempo mínimo de preenchimento, contra envios automáticos. */
const COOLDOWN = 30_000
const MIN_FILL = 3_000

function validate(lead: Lead, privacy: boolean): Errors {
  const errors: Errors = {}
  const digits = lead.phone.replace(/\D/g, "").length
  if (lead.name.length < 2) errors.name = "Informe o seu nome."
  if (lead.company.length < 2) errors.company = "Informe o nome da empresa ou do projeto."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) errors.email = "Informe um e-mail válido, como nome@empresa.com.br."
  if (digits < 10 || digits > 13) errors.phone = "Informe o número com DDD."
  if (!lead.segment) errors.segment = "Escolha o segmento mais próximo."
  if (!lead.need) errors.need = "Escolha uma opção. Se não souber, use \"Outra necessidade\"."
  if (lead.problem.length < 10) errors.problem = "Descreva o problema em pelo menos uma frase."
  if (!privacy) errors.privacy = "Confirme que você leu a Política de Privacidade."
  return errors
}

type FieldProps = { name: keyof Lead; label: string; optional?: boolean; error?: string; wide?: boolean; children: (props: { id: string; name: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode }

function Field({ name, label, optional, error, wide, children }: FieldProps) {
  const id = useId()
  return (
    <div className={`field ${wide ? "sm:col-span-2" : ""}`}>
      <label htmlFor={id}>
        {label} {optional && <span className="font-normal text-soft">(opcional)</span>}
      </label>
      {children({ id, name, "aria-invalid": !!error, "aria-describedby": error ? `${id}-erro` : undefined })}
      {error && <p id={`${id}-erro`} className="font-normal text-[#ffb3b3]">{error}</p>}
    </div>
  )
}

export default function Contact() {
  const [params] = useSearchParams()
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const opened = useRef(0)
  const lastSent = useRef(-COOLDOWN)
  const [errors, setErrors] = useState<Errors>({})
  const subject = (params.get("assunto") ?? "").slice(0, 120)
  const asked = params.get("necessidade") ?? ""
  const initialNeed = (needs as readonly string[]).includes(asked) ? asked : ""

  useEffect(() => {
    opened.current = performance.now()
  }, [])

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === "sending") return
    const form = e.currentTarget
    const data = new FormData(form)
    const get = (key: string) => String(data.get(key) ?? "").trim()
    const lead: Lead = {
      name: get("name"),
      company: get("company"),
      email: get("email"),
      phone: get("phone"),
      segment: get("segment"),
      need: get("need"),
      subject,
      problem: get("problem"),
      systems: get("systems"),
      deadline: get("deadline"),
      budget: get("budget"),
    }
    const found = validate(lead, data.get("privacy") === "on")
    setErrors(found)
    setStatus("idle")
    const first = Object.keys(found)[0]
    if (first) {
      ;(form.elements.namedItem(first) as HTMLElement | null)?.focus()
      return
    }
    const now = performance.now()
    // Campo invisível preenchido, envio rápido demais ou repetido em sequência.
    if (get("website") || now - opened.current < MIN_FILL || now - lastSent.current < COOLDOWN) {
      setStatus("error")
      return
    }
    setStatus("sending")
    try {
      await submitLead(lead)
      lastSent.current = performance.now()
      form.reset()
      setStatus("sent")
    } catch {
      setStatus("error")
    }
  }

  /** O aviso some assim que o campo é corrigido. */
  const clear = (e: FormEvent<HTMLFormElement>) => {
    const name = (e.target as HTMLInputElement).name as keyof Errors
    if (errors[name]) setErrors((all) => ({ ...all, [name]: undefined }))
  }

  return (
    <section id="contato" className="ambient py-16 lg:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="text-2xl font-medium">Canais de atendimento</h2>
          <ul className="mt-5 space-y-2 text-lg">
            <li><a className="link !font-normal" href={whatsappUrl()} target="_blank" rel="noreferrer"><MessageCircle className="!h-5 !w-5 text-gold" aria-hidden="true" />WhatsApp {PHONE_LABEL}</a></li>
            <li><a className="link !font-normal" href={`mailto:${EMAIL}`}><Mail className="!h-5 !w-5 text-gold" aria-hidden="true" />{EMAIL}</a></li>
            <li className="flex items-center gap-2 py-1"><MapPin className="h-5 w-5 text-gold" aria-hidden="true" />Curitiba, Paraná</li>
          </ul>
          <div className="mt-10 border-t border-white/15 pt-6 leading-relaxed text-soft">
            <h3 className="font-medium text-white">O que não enviar</h3>
            <p className="mt-2">Não inclua senhas, credenciais, documentos sigilosos, dados bancários ou informações pessoais de terceiros. Se forem necessários, combinamos antes a forma segura de envio.</p>
          </div>
        </div>

        <form onSubmit={onSubmit} onInput={clear} noValidate className="glass space-y-12 rounded-2xl p-5 sm:p-10">
          <fieldset className="grid gap-5 sm:grid-cols-2">
            <legend className="mb-5 text-2xl font-medium">Sobre você</legend>
            <Field name="name" label="Nome" error={errors.name}>{(p) => <input {...p} autoComplete="name" required maxLength={120} />}</Field>
            <Field name="company" label="Nome da empresa" error={errors.company}>{(p) => <input {...p} autoComplete="organization" required maxLength={120} />}</Field>
            <Field name="email" label="E-mail" error={errors.email}>{(p) => <input {...p} type="email" autoComplete="email" required maxLength={160} />}</Field>
            <Field name="phone" label="Telefone ou WhatsApp" error={errors.phone}>{(p) => <input {...p} type="tel" autoComplete="tel" required maxLength={30} />}</Field>
            <Field name="segment" label="Segmento de atuação" wide error={errors.segment}>
              {(p) => (
                <select {...p} defaultValue="" required>
                  <option value="">Selecione</option>
                  {segments.map((s) => <option key={s.name}>{s.name}</option>)}
                  <option>Outro segmento</option>
                </select>
              )}
            </Field>
          </fieldset>

          <fieldset className="grid gap-5 sm:grid-cols-2">
            <legend className="mb-5 text-2xl font-medium">Sobre o desafio</legend>
            {subject && <p className="rounded-md border border-white/15 bg-white/[.05] px-4 py-3 sm:col-span-2">Assunto: <strong className="font-medium">{subject}</strong></p>}
            <Field name="need" label="Tipo de solução desejada" wide error={errors.need}>
              {(p) => (
                <select {...p} key={initialNeed} defaultValue={initialNeed} required>
                  <option value="">Selecione</option>
                  {needs.map((n) => <option key={n}>{n}</option>)}
                </select>
              )}
            </Field>
            <Field name="problem" label="Descrição do problema" wide error={errors.problem}>{(p) => <textarea {...p} rows={4} required maxLength={3000} placeholder="O que precisa ser resolvido?" />}</Field>
            <Field name="systems" label="Sistemas utilizados atualmente" optional wide>{(p) => <input {...p} maxLength={300} placeholder="Por exemplo: ERP, CRM, planilhas" />}</Field>
            <Field name="deadline" label="Prazo desejado" optional>
              {(p) => (
                <select {...p} defaultValue="">
                  <option value="">Selecione</option>
                  {deadlines.map((d) => <option key={d}>{d}</option>)}
                </select>
              )}
            </Field>
            <Field name="budget" label="Faixa de investimento" optional>
              {(p) => (
                <select {...p} defaultValue="">
                  <option value="">Selecione</option>
                  {budgets.map((b) => <option key={b}>{b}</option>)}
                </select>
              )}
            </Field>
          </fieldset>

          <div aria-hidden="true" className="absolute -left-[999rem]">
            <label>Não preencha este campo<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>

          <div>
            <label className="flex max-w-2xl items-start gap-3 leading-relaxed">
              <input type="checkbox" name="privacy" required aria-invalid={!!errors.privacy} aria-describedby={errors.privacy ? "privacy-erro" : undefined} className="mt-1 h-5 w-5 shrink-0 accent-[#F4B73D]" />
              <span>Li a <Link to="/privacidade" target="_blank" className="font-medium text-gold underline underline-offset-4">Política de Privacidade</Link> e sei como meus dados serão usados para responder a este contato.</span>
            </label>
            {errors.privacy && <p id="privacy-erro" className="mt-2 text-sm text-[#ffb3b3]">{errors.privacy}</p>}
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-soft">O envio passa pelo serviço EmailJS e chega ao e-mail da JVR. Não usamos estes dados para publicidade.</p>
            <button type="submit" disabled={status === "sending"} className="btn btn-gold mt-6 w-full sm:w-auto sm:min-w-64">
              {status === "sending" ? "Enviando..." : "Enviar desafio"}
            </button>
            <div role="status" className="mt-6">
              {status === "sent" && (
                <p className="rounded-lg border border-[#6fd6a4] bg-[#123c38] p-5 text-[#d5f7e6]">Mensagem enviada. Vamos ler o seu relato e responder por um dos contatos informados.</p>
              )}
              {status === "error" && (
                <p className="rounded-lg border border-[#ff9d9d] bg-[#471f2a] p-5 text-[#ffe1e1]">
                  Não foi possível enviar agora. Seu texto continua no formulário. Tente de novo ou{" "}
                  <a className="font-medium underline" href={whatsappUrl()} target="_blank" rel="noreferrer">fale pelo WhatsApp</a>.
                </p>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
