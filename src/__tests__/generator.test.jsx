import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Generator from '@/pages/generator'

// Mock Layout (para evitar problemas)
jest.mock('@/components/Layout', () => ({ children }) => <div>{children}</div>)

describe('CP-06 | Generación básica', () => {
  test('genera actividad correctamente', async () => {
    render(<Generator />)

    const input = screen.getByPlaceholderText(/ecuaciones/i)
    await userEvent.type(input, 'Fracciones')

    const btn = screen.getByText(/generar con ia/i)
    await userEvent.click(btn)

    expect(await screen.findByText(/cuestionario/i)).toBeInTheDocument()
  })
})

describe('CP-07 | Materia personalizada', () => {
  test('envía materia personalizada', async () => {
    render(<Generator />)

    await userEvent.click(screen.getByText('Otra'))

    const inputCustom = screen.getByPlaceholderText(/especifica la materia/i)
    await userEvent.type(inputCustom, 'Programación')

    expect(inputCustom.value).toBe('Programación')
  })
})

describe('CP-08 | Ctrl + Enter', () => {
  test('dispara generación', async () => {
    render(<Generator />)

    const input = screen.getByPlaceholderText(/ecuaciones/i)
    await userEvent.type(input, 'Álgebra')

    fireEvent.keyDown(document, { key: 'Enter', ctrlKey: true })

    expect(await screen.findByText(/cuestionario/i)).toBeInTheDocument()
  })
})

describe('CP-09 | Validación', () => {
  test('no genera si no hay tema', async () => {
    render(<Generator />)

    const btn = screen.getByText(/generar con ia/i)
    await userEvent.click(btn)

    expect(screen.queryByText(/cuestionario/i)).not.toBeInTheDocument()
  })
})

describe('CP-10 | Render resultado', () => {
  test('muestra el resultado generado', async () => {
    render(<Generator />)

    const input = screen.getByPlaceholderText(/ecuaciones/i)
    await userEvent.type(input, 'Fracciones')

    const btn = screen.getByText(/generar con ia/i)
    await userEvent.click(btn)

    expect(await screen.findByText(/objetivos de aprendizaje/i)).toBeInTheDocument()
  })
})