import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/anton/latin-400.css'
import '@fontsource/anton/vietnamese-400.css'
import '@fontsource-variable/manrope'
import 'lenis/dist/lenis.css'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
if (root.firstElementChild) hydrateRoot(root, <App />)
else createRoot(root).render(<App />)
