function Navbar({ onPageChange }) {
  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <span className="navbar-brand">API</span>

      <div>
        <button className="btn btn-outline-light me-2" onClick={() => onPageChange('users')}>
          Users
        </button>

        <button className="btn btn-outline-light me-2" onClick={() => onPageChange('products')}>
          Products
        </button>

        <button className="btn btn-outline-light" onClick={() => onPageChange('countries')}>
          Countries
        </button>
      </div>
    </nav>
  )
}

export default Navbar