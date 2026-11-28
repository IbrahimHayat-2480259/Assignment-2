function ProductCard({ title, price, thumbnail }) {
  return (
    <div className="card h-100">
      <img src={thumbnail} className="card-img-top" alt={title} />

      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">Price: ${price}</p>
      </div>
    </div>
  )
}

export default ProductCard