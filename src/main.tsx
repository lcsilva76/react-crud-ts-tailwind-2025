import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import FormProduto from './routes/FormProduto/index.tsx'
import ListaProduto from './routes/ListaProduto/index.tsx'

const router = createBrowserRouter([{
  path:'/',
  element:<App/>,
  children:[
    {path:'/',element:<ListaProduto/>},
    {path:'/incluir',element:<FormProduto/>},
    {path:'/editar/:id',element:<FormProduto/>}
  ]
}])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

