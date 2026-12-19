import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import App from "./App"
import { SITE } from "./content/seo"
import "./index.css"

const { protocol, hash, href } = window.location

// Os endereços antigos usavam "#/": leva ao endereço atual da mesma página.
if (hash.startsWith("#/")) window.history.replaceState(null, "", hash.slice(1))

if (protocol === "http:" && href.startsWith(SITE.replace("https:", "http:"))) {
  window.location.replace(href.replace("http:", "https:"))
} else {
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  )
}
