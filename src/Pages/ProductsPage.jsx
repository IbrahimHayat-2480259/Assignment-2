
import { useState, useEffect } from 'react'
import { getProducts } from '../services/productService'
import ProductCard from '../components/ProductCard'

function ProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {

    async function loadProducts() {
      try {
        setLoading(true)
        setError('')

        const data = await getProducts()

        setProducts(data.products)

      } catch (err) {
        setError(err.message)

      } finally {
        setLoading(false)
      }
    }

    loadProducts()

  }, [])

  if (loading) {
    return <h3>Loading products...</h3>
  }

  if (error) {
    return <h3>{error}</h3>
  }

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Products</h1>

      <div className="row">
        {products.map((product) => (
          <div className="col-md-4 mb-3" key={product.id}>
            <ProductCard
              title={product.title}
              price={product.price}
              thumbnail={product.thumbnail}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductsPage
