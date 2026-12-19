import { lazy } from "react"
import { Navigate, Route, Routes } from "react-router-dom"
import Layout from "./Layout"
import Home from "./pages/Home"

const Solucoes = lazy(() => import("./pages/Solucoes"))
const Solucao = lazy(() => import("./pages/Solucao"))
const Produtos = lazy(() => import("./pages/Produtos"))
const Produto = lazy(() => import("./pages/Produto"))
const Projetos = lazy(() => import("./pages/Projetos"))
const Projeto = lazy(() => import("./pages/Projeto"))
const LabsPage = lazy(() => import("./pages/LabsPage"))
const Empresa = lazy(() => import("./pages/Empresa"))
const Contato = lazy(() => import("./pages/Contato"))
const Confianca = lazy(() => import("./pages/Confianca"))
const Insights = lazy(() => import("./pages/Insights"))
const TermosDeUso = lazy(() => import("./pages/TermosDeUso"))
const PoliticaDePrivacidade = lazy(() => import("./pages/PoliticaDePrivacidade"))
const PoliticaDeCookies = lazy(() => import("./pages/PoliticaDeCookies"))
const UsoDeIA = lazy(() => import("./pages/UsoDeIA"))
const Contratacao = lazy(() => import("./pages/Contratacao"))
const Confidencialidade = lazy(() => import("./pages/Confidencialidade"))
const Vulnerabilidades = lazy(() => import("./pages/Vulnerabilidades"))
const Seguranca = lazy(() => import("./pages/Seguranca"))
const Propriedade = lazy(() => import("./pages/Propriedade"))
const NaoEncontrada = lazy(() => import("./pages/NaoEncontrada"))

/** Ao criar uma rota, registre também o título e a descrição em src/content/seo.ts. */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/solucoes" element={<Solucoes />} />
        <Route path="/solucoes/extensoes-e-bots" element={<Navigate to="/solucoes/extensoes-de-navegador" replace />} />
        <Route path="/solucoes/:slug" element={<Solucao />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/produtos/:slug" element={<Produto />} />
        <Route path="/projetos" element={<Projetos />} />
        <Route path="/projetos/:slug" element={<Projeto />} />
        <Route path="/labs" element={<LabsPage />} />
        <Route path="/empresa" element={<Empresa />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="/central-de-confianca" element={<Confianca />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/termos" element={<TermosDeUso />} />
        <Route path="/privacidade" element={<PoliticaDePrivacidade />} />
        <Route path="/cookies" element={<PoliticaDeCookies />} />
        <Route path="/ia-responsavel" element={<UsoDeIA />} />
        <Route path="/contratacao" element={<Contratacao />} />
        <Route path="/confidencialidade" element={<Confidencialidade />} />
        <Route path="/vulnerabilidades" element={<Vulnerabilidades />} />
        <Route path="/seguranca" element={<Seguranca />} />
        <Route path="/propriedade-intelectual" element={<Propriedade />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  )
}
