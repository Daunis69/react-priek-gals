function BatchTable({ batches }) {
  return (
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
            <td>{batch.number}</td>
            <td>{batch.product.name}</td>
            <td>{batch.produced_at}</td>
            <td>{batch.liters}</td>
            <td>
              <span className={'status ' + (batch.status === 'gatavs' ? 'done' : 'progress')}>
                {batch.status}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default BatchTable
