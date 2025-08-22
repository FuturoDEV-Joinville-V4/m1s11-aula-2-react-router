import { Outlet } from "react-router"
import { Navegacao } from "../components/Navegacao"

export function Layout() {
    // return <Outlet />
    return (
        <div>
            <Navegacao />
            <Outlet />
        </div>
    )
}