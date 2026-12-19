import type { LegalDoc } from "./types"

/** Descreve o tratamento real do site. Se um fornecedor ou formulário mudar, atualize também este texto. */
export const privacidade: LegalDoc = {
  title: "Política de Privacidade",
  intro: "Quais dados pessoais tratamos neste site, por que fazemos isso e como você pode exercer os seus direitos.",
  version: "2.1",
  updatedAt: "19/12/2026",
  sections: [
    {
      id: "controlador",
      title: "Controlador",
      clauses: [
        "A JVR Soluções Inteligentes, de Curitiba, Paraná, é a controladora dos dados pessoais recebidos por este site, pois define as finalidades e os meios do tratamento.",
        "O canal para assuntos de privacidade é jvr.solucoes8@gmail.com. Dados cadastrais complementares do controlador podem ser solicitados por esse endereço.",
        "Em projetos contratados, os papéis de controlador e operador são definidos no contrato de cada cliente. Esta Política trata apenas do site e do contato comercial.",
      ],
    },
    {
      id: "dados",
      title: "Categorias de dados",
      clauses: [
        {
          text: "Podemos tratar:",
          items: [
            "identificação e contato: nome, e-mail e telefone ou WhatsApp;",
            "dados profissionais: nome da empresa e segmento de atuação;",
            "conteúdo do pedido: solução desejada, descrição do problema e, se informados, sistemas utilizados, prazo e faixa de investimento;",
            "dados técnicos de conexão, como endereço IP e data de acesso, registrados pelos fornecedores de hospedagem e envio.",
          ],
        },
        "Não solicitamos dados pessoais sensíveis, documentos, senhas ou dados bancários. Pedimos que não sejam enviados.",
      ],
    },
    {
      id: "origem",
      title: "Origem dos dados",
      clauses: [
        "Os dados de contato são fornecidos por você no formulário, por e-mail ou pelo WhatsApp. Os dados técnicos são gerados pela conexão com os serviços de hospedagem e envio.",
        "Este site não compra nem obtém listas de contatos de terceiros.",
      ],
    },
    {
      id: "formularios",
      title: "Formulário de contato",
      clauses: [
        "Os campos obrigatórios servem para identificar o pedido e responder. Sistemas utilizados, prazo e faixa de investimento são opcionais. Quem preferir pode escrever diretamente para o e-mail da JVR, com as informações que desejar.",
        "Antes do envio, pedimos que você confirme a leitura desta Política. Essa confirmação registra ciência e não é um consentimento genérico para outros usos dos dados.",
        "Ao enviar o formulário, o conteúdo é transmitido ao serviço EmailJS, que o encaminha à caixa de e-mail da JVR.",
      ],
    },
    {
      id: "navegacao",
      title: "Dados de navegação",
      clauses: [
        "O código deste site não utiliza ferramentas de análise de audiência, publicidade ou rastreamento entre sites.",
        "O provedor de hospedagem, GitHub Pages, pode registrar dados técnicos de acesso, como o endereço IP, para fins de segurança e operação, conforme a política dele.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies",
      clauses: ["O código deste site não grava cookies nem utiliza o armazenamento do navegador. Detalhes e informações sobre futuras mudanças estão na Política de Cookies."],
    },
    {
      id: "finalidades",
      title: "Finalidades",
      clauses: [
        {
          text: "Usamos os dados para:",
          items: [
            "responder mensagens e pedidos;",
            "avaliar a necessidade apresentada e preparar propostas;",
            "manter o histórico do relacionamento comercial;",
            "proteger o site contra abuso e fraude;",
            "cumprir obrigações legais e exercer direitos.",
          ],
        },
        "Não vendemos dados pessoais nem os utilizamos para decisões exclusivamente automatizadas.",
      ],
    },
    {
      id: "bases-legais",
      title: "Bases legais",
      clauses: [
        {
          text: "Conforme a situação, o tratamento se apoia nas seguintes hipóteses da LGPD:",
          items: [
            "procedimentos preliminares relacionados a contrato, a pedido do titular (art. 7º, V);",
            "legítimo interesse, para responder contatos institucionais e proteger o site (art. 7º, IX);",
            "cumprimento de obrigação legal ou regulatória (art. 7º, II);",
            "exercício regular de direitos (art. 7º, VI);",
            "consentimento, quando for solicitado de forma específica (art. 7º, I).",
          ],
        },
      ],
    },
    {
      id: "fornecedores",
      title: "Fornecedores e operadores",
      clauses: [
        {
          text: "Os seguintes serviços participam do funcionamento do site ou do contato:",
          items: [
            "GitHub Pages: hospedagem das páginas;",
            "EmailJS: transmissão do formulário;",
            "Gmail, do Google: recebimento e guarda das mensagens;",
            "WhatsApp, da Meta: conversa iniciada por você ao clicar no link.",
          ],
        },
        "Esses fornecedores também tratam dados conforme as próprias políticas e, em algumas atividades, podem atuar como controladores independentes.",
        "Dados podem ser compartilhados com autoridades quando houver obrigação legal ou ordem válida.",
      ],
    },
    {
      id: "transferencia-internacional",
      title: "Transferência internacional",
      clauses: ["Os fornecedores citados podem armazenar ou processar dados fora do Brasil. Nesses casos, a transferência deve observar as hipóteses e garantias previstas nos artigos 33 a 36 da LGPD e nas normas da Agência Nacional de Proteção de Dados (ANPD)."],
    },
    {
      id: "armazenamento",
      title: "Armazenamento e retenção",
      clauses: [
        "As mensagens ficam na caixa de e-mail da JVR e nos registros do serviço de envio, conforme a configuração e a política do fornecedor.",
        "Mantemos os dados enquanto durar o atendimento ou a negociação e pelo tempo necessário ao cumprimento de obrigações legais ou ao exercício de direitos.",
      ],
    },
    {
      id: "eliminacao",
      title: "Eliminação e anonimização",
      clauses: ["Encerrada a finalidade, os dados devem ser eliminados ou anonimizados, salvo nas hipóteses de conservação permitidas pelo art. 16 da LGPD."],
    },
    {
      id: "seguranca",
      title: "Segurança",
      clauses: ["Adotamos medidas proporcionais ao site, como a redução dos dados solicitados e a restrição das conexões que a página pode fazer. Os controles em prática e os planejados estão na Central de Confiança. Nenhuma medida elimina todos os riscos."],
    },
    {
      id: "direitos",
      title: "Direitos do titular",
      clauses: [
        {
          text: "Nos termos do art. 18 da LGPD, você pode solicitar:",
          items: [
            "confirmação do tratamento e acesso aos dados;",
            "correção de dados incompletos, inexatos ou desatualizados;",
            "anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade;",
            "portabilidade, conforme a regulamentação;",
            "informação sobre compartilhamento;",
            "oposição a tratamento irregular;",
            "eliminação de dados tratados com consentimento, observadas as exceções legais.",
          ],
        },
        "Você também pode apresentar reclamação à ANPD e aos órgãos de defesa do consumidor, quando cabível.",
      ],
    },
    {
      id: "pedidos",
      title: "Acesso e correção",
      clauses: ["Envie o pedido para jvr.solucoes8@gmail.com e descreva o que deseja. Poderemos solicitar apenas as informações necessárias para confirmar sua identidade. As respostas seguem os prazos da legislação."],
    },
    {
      id: "revogacao",
      title: "Revogação do consentimento",
      clauses: ["Quando o tratamento depender de consentimento, ele pode ser revogado a qualquer momento pelo mesmo canal. A revogação não invalida o que foi feito antes dela."],
    },
    {
      id: "incidentes",
      title: "Incidentes",
      clauses: ["Se um incidente puder causar risco ou dano relevante aos titulares, a JVR avaliará as medidas cabíveis e fará as comunicações previstas no art. 48 da LGPD e na Resolução CD/ANPD nº 15/2024, nos prazos aplicáveis."],
    },
    {
      id: "menores",
      title: "Crianças e adolescentes",
      clauses: ["O site é destinado a empresas e profissionais, e não busca coletar dados de crianças ou adolescentes. Se isso ocorrer, o responsável pode pedir a eliminação pelo canal de privacidade."],
    },
    {
      id: "ia",
      title: "Inteligência artificial",
      clauses: ["As demonstrações públicas não enviam dados a modelos de IA. Se a JVR passar a usar IA no atendimento realizado pelo site, esta Política será atualizada antes do início desse tratamento."],
    },
    {
      id: "canal",
      title: "Canal de privacidade",
      clauses: ["Dúvidas e solicitações sobre dados pessoais: jvr.solucoes8@gmail.com."],
    },
    {
      id: "atualizacoes",
      title: "Atualizações",
      clauses: ["Esta Política pode mudar para acompanhar a lei ou o funcionamento do site. A versão e a data constam no início do documento. Mudanças relevantes serão informadas nesta página."],
    },
  ],
}
