function BatchTable({ batches }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Numurs</th>
            <th>Produkts</th>
            <th>Datums</th>
            <th>Litri</th>
            <th>Statuss</th>
          </tr>
        </thead>
        <tbody>
          {batches.map((batch) => (
            <tr key={batch.id}>
              <td data-label="Numurs">{batch.number}</td>
              <td data-label="Produkts">{batch.product.name}</td>
              <td data-label="Datums">{batch.produced_at}</td>
              <td data-label="Litri">{batch.liters}</td>
              <td data-label="Statuss">
                <span className={'status ' + (batch.status === 'gatavs' ? 'done' : 'progress')}>
                  {batch.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default BatchTable
