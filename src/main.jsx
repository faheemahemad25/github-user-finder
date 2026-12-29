import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <>
    <App/>
  </>
)


// createRoot(document.getElementById('root')).render(
//   <BrowserRouter basename="/github-user-finder/">
//     <App/>
//   </BrowserRouter>
// )

