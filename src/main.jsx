import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// rendering App component(App.jsx) into root element (means element which has id root)
createRoot(document.getElementById('root')).render(<App />)
