import './lib/installPopoverPolyfill.js'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CartProvider } from './context/CartContext.jsx'
import { HomePage } from './pages/HomePage.jsx'
import { ProductPage } from './pages/ProductPage.jsx'
import { CartPage } from './pages/CartPage.jsx'
import { CustomPage } from './pages/CustomPage.jsx'
import { BlackFridayPage } from './pages/BlackFridayPage.jsx'
import './styles/global.css'
import './styles/motion.css'
import './styles/studio.css'
import './styles/campaign.css'
import { installPageTransitions } from './lib/pageTransitions.js'

installPageTransitions()

const page = document.body.dataset.page
const PAGES = { product: ProductPage, cart: CartPage, custom: CustomPage, 'black-friday': BlackFridayPage }
const Page = PAGES[page] || HomePage

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <Page />
    </CartProvider>
  </StrictMode>
)
