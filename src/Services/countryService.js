
export async function getCountries() {
  const response = await fetch(
    'https://restcountries.com/v3.1/all?fields=name,capital,flags,region,population'
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(
      data.errors?.[0]?.message || 'Failed to fetch countries'
    )
  }

  return data
}
