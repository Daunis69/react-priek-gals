import { useEffect, useState } from 'react'
import { getData } from './api'
import ProductCard from './components/ProductCard'
import BatchTable from './components/BatchTable'

const STATUSES = ['vārīšana', 'raudzēšana', 'nogatavināšana', 'pildīšana', 'gatavs']

function App() {
  const [products, setProducts] = useState([])
  const [batches, setBatches] = useState([])
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // ielādē datus no API vienreiz, kad lapa atveras
  useEffect(() => {
    Promise.all([getData('/products'), getData('/batches')])
      .then(([productData, batchData]) => {
        setProducts(productData)
        setBatches(batchData)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  // ja statuss izvēlēts, rāda tikai partijas ar šo statusu
  const shownBatches = status ? batches.filter((b) => b.status === status) : batches

  return (
    <>
      <header>
        <h1>KEO rūpnīca</h1>
        <p>Mūsu produkti un ražošanas gaita</p>
      </header>

      <main>
        {loading && <p>Ielādē...</p>}
        {error && <p className="error">{error}</p>}

        <h2>Produkti</h2>
        <div className="products">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <h2>Ražošanas partijas</h2>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Visi statusi</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <BatchTable batches={shownBatches} />
      </main>

      <footer>Skolas projekts · nav oficiāla KEO lapa</footer>
    </>
  )
}

export default App
