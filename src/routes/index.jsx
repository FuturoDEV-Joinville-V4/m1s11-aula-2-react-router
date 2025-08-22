import { createBrowserRouter } from 'react-router'
import { HomePage } from '../pages/Home'
import { SobrePage } from '../pages/Sobre'
import { BlogPage } from '../pages/Blog'
import { ContatoPage } from '../pages/Contato'
import { NaoEncontradoPage } from '../pages/NaoEncontrado'
import { ArtigoPage } from '../pages/Artigo'
import { Layout } from '../templates/layout'

export const routes = createBrowserRouter([
    {
        path: "/",
        Component: Layout,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: "/sobre",
                element: <SobrePage />
            },
            {
                path: "/blog",
                element: <BlogPage />
            },
            {
                path: "/blog/:slug",
                element: <ArtigoPage />
            },
            {
                path: "/contato",
                element: <ContatoPage />
            },
            {
                path: "*",
                element: <NaoEncontradoPage />
            }
        ]
    }
])