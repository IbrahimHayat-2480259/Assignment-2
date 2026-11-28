
import { useState } from 'react'
import Navbar from './components/Navbar'
import UsersPage from './pages/UsersPage'
import ProductsPage from './pages/ProductsPage'
import CountriesPage from './pages/CountriesPage'

function App() {
  const [activePage, setActivePage] = useState('users')

  return (
    <>
      <Navbar onPageChange={setActivePage} />

      {activePage === 'users' && <UsersPage />}
      {activePage === 'products' && <ProductsPage />}
      {activePage === 'countries' && <CountriesPage />}
    </>
  )
}

export default App
