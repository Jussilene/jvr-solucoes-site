export type Clause = string | { text: string; items: string[] }

/** A numeração das cláusulas é gerada na página. Ao mudar o conteúdo, atualize a versão e a data. */
export type LegalDoc = {
  title: string
  intro: string
  version: string
  updatedAt: string
  sections: { id: string; title: string; clauses: Clause[] }[]
}
