import { useId, useState, type FormEvent, type ReactNode } from "react"
import { Mail, MapPin, MessageCircle } from "lucide-react"
import { Link, useSearchParams } from "react-router-dom"
import { needs } from "@/content/needs"
import { segments } from "@/content/solutions"
import { EMAIL, PHONE_LABEL, whatsappUrl } from "@/lib/contact"
import { submitLead, type Lead } from "@/lib/lead"

type Errors = Partial<Record<keyof Lead, string>>
const channels = ["E-mail", "WhatsApp", "Telefone"]
const deadlines = ["O quanto antes", "Em até 3 meses", "De 3 a 6 meses", "Sem prazo definido"]

function validate(lead: Lead): Errors {
  const errors: Errors = {}
  const digits = lead.phone.replace(/\D/g, "").length
  if (lead.name.length < 2) errors.name = "Informe o seu nome."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) errors.email = "Informe um e-mail válido, como nome@empresa.com.br."
  if (lead.phone && (digits < 10 || digits > 13)) errors.phone = "Informe o número com DDD."
  else if (!lead.phone && lead.channel !== "E-mail") errors.phone = `Informe o número para contato por ${lead.channel === "WhatsApp" ? "WhatsApp" : "telefone"}.`
  if (!lead.need) errors.need = "Escolha uma opção. Se não souber, escolha a última."
  if (lead.problem.length < 10) errors.problem = "Descreva o problema em pelo menos uma frase."
  return errors
}

type FieldProps = { name: keyof Lead; label: string; optional?: boolean; error?: string; wide?: boolean; children: (props: { id: string; name: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode }

function Field({ name, label, optional, error, wide, children }: FieldProps) {
  const id = useId()
  return (
    <div className={`field ${wide ? "sm:col-span-2" : ""}`}>
      <label htmlFor={id}>
        {label} {optional && <span className="font-normal text-slate">(opcional)</span>}
      </label>
      {children({ id, name, "aria-invalid": !!error, "aria-describedby": error ? `${id}-erro` : undefined })}
      {error && <p id={`${id}-erro`} className="font-normal text-red-800">{error}</p>}
    </div>
  )
}

export default function Contact() {
  const [params] = useSearchParams()
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [errors, setErrors] = useState<Errors>({})
  const subject = (params.get("assunto") ?? "").slice(0, 120)
  const asked = params.get("necessidade") ?? ""
  const initialNeed = (needs as readonly string[]).includes(asked) ? asked : ""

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
      process: get("process"),
      result: get("result"),
      deadline: get("deadline"),
      budget: get("budget"),
      channel: get("channel"),
    }
    const found = validate(lead)
    setErrors(found)
    setStatus("idle")
    const first = Object.keys(found)[0]
    if (first) {
      ;(form.elements.namedItem(first) as HTMLElement | null)?.focus()
      return
    }
    // Campo invisível para pessoas: só robôs preenchem.
    if (get("website")) {
      setStatus("error")
      return
    }
    setStatus("sending")
    try {
      await submitLead(lead)
      form.reset()
      setStatus("sent")
    } catch {
      setStatus("error")
    }
  }

  /** O aviso some assim que o campo é corrigido. */
  const clear = (e: FormEvent<HTMLFormElement>) => {
    const name = (e.target as HTMLInputElement).name as keyof Lead
    if (errors[name]) setErrors((all) => ({ ...all, [name]: undefined }))
  }

  return (
    <section id="contato" className="bg-paper py-16 text-ink lg:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="text-2xl font-medium">Canais de atendimento</h2>
          <ul className="mt-5 space-y-2 text-lg">
            <li><a className="link !font-normal" href={whatsappUrl()} target="_blank" rel="noreferrer"><MessageCircle className="!h-5 !w-5 text-cobalt" aria-hidden="true" />WhatsApp {PHONE_LABEL}</a></li>
            <li><a className="link !font-normal" href={`mailto:${EMAIL}`}><Mail className="!h-5 !w-5 text-cobalt" aria-hidden="true" />{EMAIL}</a></li>
            <li className="flex items-center gap-2 py-1"><MapPin className="h-5 w-5 text-cobalt" aria-hidden="true" />Curitiba, Paraná</li>
          </ul>
          <div className="mt-10 border-t border-line pt-6 leading-relaxed text-slate">
            <h3 className="font-medium text-ink">O que não enviar</h3>
            <p className="mt-2">Não inclua senhas, credenciais, documentos, dados bancários ou informações pessoais de terceiros. Se forem necessários, combinamos antes a forma segura de envio.</p>
          </div>
        </div>

        <form onSubmit={onSubmit} onInput={clear} noValidate className="space-y-12">
          <fieldset className="grid gap-5 sm:grid-cols-2">
            <legend className="mb-5 text-2xl font-medium">Sobre você</legend>
            <Field name="name" label="Nome" error={errors.name}>{(p) => <input {...p} autoComplete="name" required maxLength={120} />}</Field>
            <Field name="company" label="Empresa" optional>{(p) => <input {...p} autoComplete="organization" maxLength={120} />}</Field>
            <Field name="email" label="E-mail profissional" error={errors.email}>{(p) => <input {...p} type="email" autoComplete="email" required maxLength={160} />}</Field>
            <Field name="phone" label="Telefone ou WhatsApp" optional error={errors.phone}>{(p) => <input {...p} type="tel" autoComplete="tel" maxLength={30} />}</Field>
            <Field name="segment" label="Segmento da empresa" optional>
              {(p) => (
                <select {...p} defaultValue="">
                  <option value="">Selecione</option>
                  {segments.map((s) => <option key={s.name}>{s.name}</option>)}
                  <option>Outro segmento</option>
                </select>
              )}
            </Field>
            <Field name="channel" label="Preferência de contato">{(p) => <select {...p} defaultValue="E-mail">{channels.map((c) => <option key={c}>{c}</option>)}</select>}</Field>
          </fieldset>

          <fieldset className="grid gap-5 sm:grid-cols-2">
            <legend className="mb-5 text-2xl font-medium">Sobre o desafio</legend>
            {subject && <p className="rounded-md border border-line bg-white px-4 py-3 sm:col-span-2">Assunto: <strong className="font-medium">{subject}</strong></p>}
            <Field name="need" label="Tipo de necessidade" wide error={errors.need}>
              {(p) => (
                <select {...p} key={initialNeed} defaultValue={initialNeed} required>
                  <option value="">Selecione</option>
                  {needs.map((n) => <option key={n}>{n}</option>)}
                </select>
              )}
            </Field>
            <Field name="problem" label="Descrição do problema" wide error={errors.problem}>{(p) => <textarea {...p} rows={4} required maxLength={3000} placeholder="O que precisa ser resolvido?" />}</Field>
            <Field name="process" label="Como o processo funciona hoje" optional wide>{(p) => <textarea {...p} rows={3} maxLength={3000} placeholder="Quem participa, quais sistemas e planilhas são usados" />}</Field>
            <Field name="result" label="Resultado esperado" optional wide>{(p) => <textarea {...p} rows={3} maxLength={3000} placeholder="O que deve mudar quando o problema estiver resolvido" />}</Field>
            <Field name="deadline" label="Prazo estimado" optional>
              {(p) => (
                <select {...p} defaultValue="">
                  <option value="">Selecione</option>
                  {deadlines.map((d) => <option key={d}>{d}</option>)}
                </select>
              )}
            </Field>
            <Field name="budget" label="Faixa de investimento" optional>{(p) => <input {...p} maxLength={120} placeholder="Se já houver um valor previsto" />}</Field>
          </fieldset>

          <div aria-hidden="true" className="absolute -left-[999rem]">
            <label>Não preencha este campo<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>

          <div>
            <p className="max-w-2xl text-sm leading-relaxed text-slate">
              Usamos estas informações somente para responder ao seu contato e, se for o caso, preparar uma proposta. O envio passa pelo serviço EmailJS. Saiba mais na{" "}
              <Link to="/privacidade" className="font-medium text-ink underline underline-offset-4">Política de Privacidade</Link>.
            </p>
            <button type="submit" disabled={status === "sending"} className="btn btn-navy mt-6 w-full sm:w-auto sm:min-w-64">
              {status === "sending" ? "Enviando..." : "Enviar desafio"}
            </button>
            <div role="status" className="mt-6">
              {status === "sent" && (
                <p className="rounded-lg border border-emerald-700 bg-emerald-50 p-5 text-emerald-950">Mensagem enviada. Vamos ler o seu relato e responder pelo canal escolhido.</p>
              )}
              {status === "error" && (
                <p className="rounded-lg border border-red-700 bg-red-50 p-5 text-red-950">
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
