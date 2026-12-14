function ProductCard({ product }) {
  return (
    <div className="card">
      {product.image_url && <img src={product.image_url} alt={product.name} />}
      <h3>{product.name}</h3>
      <p className="type">
        {product.type} · {product.alcohol}%
      </p>
      <p>{product.description}</p>
    </div>
  )
}

export default ProductCard
