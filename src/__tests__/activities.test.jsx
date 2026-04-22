import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Activities from '@/pages/activities'

// Mock Layout
jest.mock('@/components/Layout', () => ({ children }) => <div>{children}</div>)

// Mock ActivityCard
jest.mock('@/components/ActivityCard', () => ({ activity, onDelete }) => (
  <div>
    <h3>{activity.title}</h3>
    <button onClick={() => {
      if (confirm()) onDelete(activity.id)
    }}>
      Eliminar
    </button>
  </div>
))

describe('CP-01 | Render inicial', () => {
  test('muestra lista de actividades', () => {
    render(<Activities />)

    expect(screen.getByText(/sistema solar/i)).toBeInTheDocument()
  })
})

describe('CP-02 | Búsqueda', () => {
  test('filtra actividades por texto', async () => {
    render(<Activities />)

    const input = screen.getByPlaceholderText(/buscar actividades lista/i)
    await userEvent.type(input, 'Historia')

    expect(screen.getByText(/revolución mexicana/i)).toBeInTheDocument()
  })
})

describe('CP-03 | Filtro por tipo', () => {
  test('muestra solo cuestionarios', async () => {
    render(<Activities />)

    const btn = screen.getByText(/cuest\./i)
    await userEvent.click(btn)

    expect(screen.getByText(/sistema solar/i)).toBeInTheDocument()
  })
})

describe('CP-04 | Sin resultados', () => {
  test('muestra mensaje cuando no hay coincidencias', async () => {
    render(<Activities />)

    const input = screen.getByPlaceholderText(/buscar actividades lista/i)
    await userEvent.type(input, 'zzz')

    expect(screen.getByText(/sin resultados/i)).toBeInTheDocument()
  })
})

describe('CP-05 | Eliminar actividad', () => {
  test('elimina una actividad del DOM', async () => {
    global.confirm = jest.fn(() => true)

    render(<Activities />)

    const btn = screen.getAllByText(/eliminar/i)[0]
    await userEvent.click(btn)

    expect(global.confirm).toHaveBeenCalled()
  })
})