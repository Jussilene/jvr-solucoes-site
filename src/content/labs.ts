export type Status = "ok" | "alert" | "info"
type Demo = { id: string; name: string; text: string }
export type TableDemo = Demo & {
  kind: "table"
  columns: [string, string, string]
  rows: { item: string; a: string; b: string; status: Status; label: string }[]
}
export type DocumentDemo = Demo & {
  kind: "document"
  fields: { key: string; name: string; value: string; check?: string }[]
}
export type LabDemo = TableDemo | DocumentDemo

/** Simulações com dados fictícios. Para incluir outra, acrescente um item a esta lista. */
export const demos: LabDemo[] = [
  {
    id: "conciliacao",
    kind: "table",
    name: "Conciliação bancária",
    text: "O extrato é comparado com os lançamentos do sistema, e o que não bate fica em destaque.",
    columns: ["Movimento", "Extrato", "Sistema"],
    rows: [
      { item: "Pix recebido", a: "R$ 4.280,00", b: "R$ 4.280,00", status: "ok", label: "Conferido" },
      { item: "Boleto 0147", a: "R$ 1.960,00", b: "R$ 1.690,00", status: "alert", label: "Divergente" },
      { item: "TED a fornecedor", a: "R$ 12.500,00", b: "R$ 12.500,00", status: "ok", label: "Conferido" },
      { item: "Tarifa bancária", a: "R$ 89,90", b: "Não lançada", status: "alert", label: "Pendente" },
      { item: "Pix enviado", a: "R$ 740,00", b: "R$ 740,00", status: "ok", label: "Conferido" },
    ],
  },
  {
    id: "fornecedores",
    kind: "table",
    name: "Fornecedores",
    text: "Notas, boletos e pagamentos são cruzados antes do vencimento, com aviso de inconsistências.",
    columns: ["Documento", "Nota", "Boleto"],
    rows: [
      { item: "Nota 2031", a: "R$ 3.400,00", b: "R$ 3.400,00", status: "ok", label: "Conferido" },
      { item: "Nota 2044", a: "R$ 5.120,00", b: "R$ 5.210,00", status: "alert", label: "Divergente" },
      { item: "Nota 2052", a: "R$ 980,00", b: "R$ 980,00", status: "info", label: "Vence amanhã" },
      { item: "Nota 2058", a: "R$ 7.650,00", b: "R$ 7.650,00", status: "ok", label: "Conferido" },
      { item: "Nota 2063", a: "R$ 1.275,00", b: "Não recebido", status: "alert", label: "Pendente" },
    ],
  },
  {
    id: "notas",
    kind: "table",
    name: "Notas de serviço",
    text: "As notas são capturadas e separadas entre recebidas, emitidas e canceladas, em pastas organizadas.",
    columns: ["Nota", "Tipo", "Valor"],
    rows: [
      { item: "NFS-e 318", a: "Emitida", b: "R$ 6.000,00", status: "ok", label: "Arquivada" },
      { item: "NFS-e 1094", a: "Recebida", b: "R$ 1.350,00", status: "ok", label: "Arquivada" },
      { item: "NFS-e 319", a: "Cancelada", b: "R$ 6.000,00", status: "info", label: "Separada" },
      { item: "NFS-e 320", a: "Emitida", b: "R$ 2.480,00", status: "ok", label: "Arquivada" },
      { item: "NFS-e 1101", a: "Recebida", b: "R$ 890,00", status: "ok", label: "Arquivada" },
    ],
  },
  {
    id: "custos",
    kind: "table",
    name: "Análise de custos",
    text: "A inteligência artificial lê os balancetes e indica onde há espaço para reduzir custos.",
    columns: ["Conta", "Mês anterior", "Mês atual"],
    rows: [
      { item: "Energia", a: "R$ 8.120,00", b: "R$ 9.870,00", status: "alert", label: "Em alta" },
      { item: "Aluguel", a: "R$ 14.000,00", b: "R$ 14.000,00", status: "ok", label: "Estável" },
      { item: "Frete", a: "R$ 5.430,00", b: "R$ 6.910,00", status: "alert", label: "Em alta" },
      { item: "Software", a: "R$ 2.300,00", b: "R$ 2.300,00", status: "info", label: "Revisar" },
      { item: "Telefonia", a: "R$ 1.180,00", b: "R$ 960,00", status: "ok", label: "Em queda" },
    ],
  },
  {
    id: "documentos",
    kind: "document",
    name: "Leitura de documentos",
    text: "Os campos de um documento são localizados e transformados em dados prontos para conferência.",
    fields: [
      { key: "issuer", name: "Prestador", value: "Oficina Modelo" },
      { key: "number", name: "Número", value: "000.482" },
      { key: "date", name: "Emissão", value: "14/08/2026" },
      { key: "service", name: "Serviço", value: "Manutenção preventiva" },
      { key: "total", name: "Valor", value: "R$ 1.850,00", check: "Diferente do pedido" },
    ],
  },
]
