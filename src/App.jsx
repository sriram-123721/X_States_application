import { useEffect, useState } from 'react'
import './App.css'

const API_BASE = 'https://crio-location-selector.onrender.com'

function App() {
  const [countries, setCountries] = useState([])
  const [states, setStates] = useState([])
  const [cities, setCities] = useState([])
  const [country, setCountry] = useState('')
  const [state, setState] = useState('')
  const [city, setCity] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch(`${API_BASE}/countries`)
        if (!response.ok) throw new Error('Could not load countries')
        const data = await response.json()
        setCountries(Array.isArray(data) ? data : data.data ?? [])
      } catch (requestError) {
        console.error('Failed to load countries:', requestError)
        setError('Error loading countries. Please try again.')
      }
    }

    fetchCountries()
  }, [])

  const handleCountryChange = async (event) => {
    const selectedCountry = event.target.value
    setCountry(selectedCountry)
    setState('')
    setCity('')
    setStates([])
    setCities([])
    setError('')

    if (!selectedCountry) return

    try {
      const response = await fetch(
        `${API_BASE}/country=${encodeURIComponent(selectedCountry)}/states`,
      )
      if (!response.ok) throw new Error('Could not load states')
      const data = await response.json()
      setStates(Array.isArray(data) ? data : data.data ?? [])
    } catch (requestError) {
      console.error('Failed to load states:', requestError)
      setError('Error loading states. Please try again.')
    }
  }

  const handleStateChange = async (event) => {
    const selectedState = event.target.value
    setState(selectedState)
    setCity('')
    setCities([])
    setError('')

    if (!selectedState) return

    try {
      const response = await fetch(
        `${API_BASE}/country=${encodeURIComponent(country)}/state=${encodeURIComponent(selectedState)}/cities`,
      )
      if (!response.ok) throw new Error('Could not load cities')
      const data = await response.json()
      setCities(Array.isArray(data) ? data : data.data ?? [])
    } catch (requestError) {
      console.error('Failed to load cities:', requestError)
      setError('Error loading cities. Please try again.')
    }
  }

  return (
    <main className="location-app">
      <h1>Select Location</h1>

      <div className="location-selectors">
        <select
          aria-label="Country"
          value={country}
          onChange={handleCountryChange}
        >
          <option value="">Select Country</option>
          {countries.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>

        <select
          aria-label="State"
          value={state}
          onChange={handleStateChange}
          disabled={!country}
        >
          <option value="">Select State</option>
          {states.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>

        <select
          aria-label="City"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          disabled={!state}
        >
          <option value="">Select City</option>
          {cities.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <p className="location-error" role="alert">
          {error}
        </p>
      )}

      {country && state && city && (
        <p className="selection-result">
          You selected <strong>{city}</strong>, <strong>{state}</strong>,{' '}
          <strong>{country}</strong>
        </p>
      )}
    </main>
  )
}

export default App
