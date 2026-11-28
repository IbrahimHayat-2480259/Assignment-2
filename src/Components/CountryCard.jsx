function CountryCard({ name, capital, flag, region, population }) {
  return (
    <div className="card h-100">
      <img src={flag} className="card-img-top" alt={name} />

      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <p className="mb-1">Capital: {capital}</p>
        <p className="mb-1">Region: {region}</p>
        <p className="mb-1">Population: {population}</p>
      </div>
    </div>
  )
}

export default CountryCard