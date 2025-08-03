import { createBrowserRouter } from "react-router-dom";
import { Home } from './pages/home'
import { Sobre } from './pages/sobre'
import { Contatos } from './pages/contatos'
import { Produtos } from './pages/produtos'
import { NotFound } from "./pages/notfound";
import { Layout } from './components/layout'
 
const router = createBrowserRouter([
    {
        element: <Layout/>,
        children: [
            {
                path: "/",
                element: <Home/>
            },
            {
                path: "/sobre",
                element: <Sobre/>
            },
            {
                path: "/contatos",
                element: <Contatos/>
            },
            {
            path: "/produtos",
            element: <Produtos />
            },
            {
                path: "/produtos/:id",
                element: <Produtos/>
            },
            {
                path: "*",
                element: <NotFound/>
            }
        ]
    }
])

export { router };