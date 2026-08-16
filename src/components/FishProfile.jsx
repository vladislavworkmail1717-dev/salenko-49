import { useState, useEffect } from 'react'
import axios from 'axios'
import './FishProfile.css'

const API_URL = 'https://jsonplaceholder.typicode.com/users'

function FishProfile({ fishId = 1 }) {
  const [fish, setFish] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    const fetchFish = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const response = await axios.get(`${API_URL}/${fishId}`)

        if (isMounted) {
          setFish(response.data)
        }
      } catch (err) {
        if (isMounted) {
          setError('Не вдалося завантажити дані про мешканця акваріума')
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    fetchFish()

    return () => {
      isMounted = false
    }
  }, [fishId])

  if (isLoading) {
    return (
      <div className="fish-profile fish-profile--loading" data-testid="fish-loading">
        <span className="fish-profile__spinner" aria-hidden="true" />
        Завантаження даних про мешканця акваріума...
      </div>
    )
  }

  if (error) {
    return (
      <div className="fish-profile fish-profile--error" data-testid="fish-error">
        {error}
      </div>
    )
  }

  if (!fish) {
    return null
  }

  return (
    <div className="fish-profile" data-testid="fish-profile">
      <h2 className="fish-profile__title">🐠 {fish.name}</h2>
      <ul className="fish-profile__details">
        <li>
          <strong>Кличка в акваріумі:</strong> {fish.username}
        </li>
        <li>
          <strong>Контакт акваріуміста:</strong> {fish.email}
        </li>
        <li>
          <strong>Регіон проживання:</strong> {fish.address?.city}
        </li>
        <li>
          <strong>Постачальник:</strong> {fish.company?.name}
        </li>
        <li>
          <strong>Телефон акваріуміста:</strong> {fish.phone}
        </li>
      </ul>
    </div>
  )
}

export default FishProfile
