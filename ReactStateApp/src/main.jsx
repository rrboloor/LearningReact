import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import data from './assets/recipe.json'
import Menu from'./components/Menu.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Menu recipes={data}/>
  </StrictMode>,
)
