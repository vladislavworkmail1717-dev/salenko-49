import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import axios from 'axios'
import FishProfile from './FishProfile'

vi.mock('axios')

const mockFishData = {
  id: 1,
  name: 'Скалярія Синя',
  username: 'blue.angelfish',
  email: 'angelfish@aquariumix.ua',
  address: { city: 'Одеса' },
  company: { name: 'AquaBreeder Co.' },
  phone: '+380-67-000-00-00',
}

describe('FishProfile', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('показує індикатор завантаження під час виконання запиту', () => {
    axios.get.mockReturnValue(new Promise(() => {}))

    render(<FishProfile fishId={1} />)

    expect(screen.getByTestId('fish-loading')).toBeInTheDocument()
    expect(
      screen.getByText(/завантаження даних про мешканця акваріума/i)
    ).toBeInTheDocument()
  })

  it('відображає дані про мешканця акваріума після успішного запиту', async () => {
    axios.get.mockResolvedValue({ data: mockFishData })

    render(<FishProfile fishId={1} />)

    await waitFor(() => {
      expect(screen.getByTestId('fish-profile')).toBeInTheDocument()
    })

    expect(screen.getByText(/скалярія синя/i)).toBeInTheDocument()
    expect(screen.getByText('blue.angelfish')).toBeInTheDocument()
    expect(screen.getByText('angelfish@aquariumix.ua')).toBeInTheDocument()
    expect(screen.getByText('Одеса')).toBeInTheDocument()
    expect(screen.getByText('AquaBreeder Co.')).toBeInTheDocument()

    expect(axios.get).toHaveBeenCalledWith(
      'https://jsonplaceholder.typicode.com/users/1'
    )
  })

  it('показує повідомлення про помилку, якщо запит не вдався', async () => {
    axios.get.mockRejectedValue(new Error('Network Error'))

    render(<FishProfile fishId={1} />)

    await waitFor(() => {
      expect(screen.getByTestId('fish-error')).toBeInTheDocument()
    })

    expect(
      screen.getByText(/не вдалося завантажити дані про мешканця акваріума/i)
    ).toBeInTheDocument()
  })
})
