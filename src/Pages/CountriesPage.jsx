
import { useState, useEffect } from 'react'
import { getCountries } from '../services/countryService'
import CountryCard from '../components/CountryCard'

function CountriesPage() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {

    async function loadCountries() {
      try {
        setLoading(true)
        setError('')

        const data = await getCountries()

        setCountries(data)

      } catch (err) {
        setError(err.message)

      } finally {
        setLoading(false)
      }
    }

    loadCountries()

  }, [])

  if (loading) {
    return <h3>Loading countries...</h3>
  }

  if (error) {
    return <h3>{error}</h3>
  }

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Countries</h1>

      <div className="row">
        {countries.map((country, index) => (
          <div className="col-md-4 mb-3" key={country.name.common || index}>
            <CountryCard
              name={country.name.common}
              capital={country.capital ? country.capital[0] : 'N/A'}
              flag={country.flags.png}
              region={country.region}
              population={country.population.toLocaleString()}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default CountriesPage
