import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "./index.css"
import App from "./App.tsx"
import DashboardApp from "./variants/DashboardApp.tsx"
import { VariantSwitch } from "./components/VariantSwitch.tsx"
import "./site.css"

// VITE_ONLY_VARIANT=b собирает сайт с одним вариантом и без переключателя (так публикуется на Pages).
const only = import.meta.env.VITE_ONLY_VARIANT as "a" | "b" | undefined
const variant = only ?? (new URLSearchParams(location.search).get("v") === "b" ? "b" : "a")
const Page = variant === "b" ? DashboardApp : App

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Page />
    {!only && <VariantSwitch current={variant} />}
  </StrictMode>
)
