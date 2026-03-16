
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import Header from './common/header.jsx'
import Footer from './common/footer.jsx'
import Contextapi from './common/contextfile/contextapi.jsx'

createRoot(document.getElementById('root')).render(

  <BrowserRouter>
    <Contextapi>
      <Header />
      <App />

      <Footer />
    </Contextapi>

  </BrowserRouter>


)
