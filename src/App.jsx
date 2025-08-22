import { RouterProvider } from "react-router"
import { routes } from "./routes"

/**
 * Estrutura de roteamento - Data mode
 * 1. Criar as rotas - createBrowserRouter
 * 2. Prover as rotas (caminho das paginas) - Provider
 */
function App() {
  return <RouterProvider router={routes} />
}

export default App
