import '@testing-library/jest-dom'
import React from 'react'

// ── localStorage mock ────────────────────────────────────────────────
const store = {}
global.localStorage = {
  getItem: (k) => store[k] ?? null,
  setItem: (k, v) => { store[k] = String(v) },
  removeItem: (k) => { delete store[k] },
  clear: () => { Object.keys(store).forEach(k => delete store[k]) },
}

// ── window.confirm mock ──────────────────────────────────────────────
global.confirm = jest.fn(() => true)

// ── window.URL mock ─────────────────────────────────────────────────
global.URL.createObjectURL = jest.fn(() => 'blob:mock-url')
global.URL.revokeObjectURL = jest.fn()

// ── click mock ──────────────────────────────────────────────────────
HTMLAnchorElement.prototype.click = jest.fn()

// ── next/router mock ─────────────────────────────────────────────────
jest.mock('next/router', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    pathname: '/generator',
    query: {},
  }),
}))

// ── next/link mock (SIN JSX) ─────────────────────────────────────────
jest.mock('next/link', () => {
  const React = require('react')
  const Link = ({ children, href }) =>
    React.createElement('a', { href }, children)

  Link.displayName = 'Link'
  return Link
})

// ── react-hot-toast mock ─────────────────────────────────────────────
jest.mock('react-hot-toast', () => ({
  __esModule: true,
  default: Object.assign(jest.fn(), {
    success: jest.fn(),
    error: jest.fn(),
    loading: jest.fn(),
    dismiss: jest.fn(),
  }),
  Toaster: () => null,
}))

// ── lucide-react mock (SIN JSX) ──────────────────────────────────────
jest.mock('lucide-react', () => {
  const React = require('react')

  const icon = (name) => {
    const C = (props) =>
      React.createElement('svg', {
        'data-testid': `icon-${name}`,
        ...props,
      })

    C.displayName = name
    return C
  }

  return {
    Eye: icon('Eye'),
    EyeOff: icon('EyeOff'),
    Mail: icon('Mail'),
    Lock: icon('Lock'),
    User: icon('User'),
    Sparkles: icon('Sparkles'),
    LayoutDashboard: icon('LayoutDashboard'),
    FileText: icon('FileText'),
    LogOut: icon('LogOut'),
    Search: icon('Search'),
    Plus: icon('Plus'),
    Download: icon('Download'),
    Trash2: icon('Trash2'),
    CheckCircle: icon('CheckCircle'),
    AlertCircle: icon('AlertCircle'),
  }
})

// ── jsPDF mock ───────────────────────────────────────────────────────
jest.mock('jspdf', () => {
  const jsPDF = jest.fn().mockImplementation(() => ({
    internal: {
      pageSize: {
        getWidth: () => 216,
        getHeight: () => 279,
      },
      getNumberOfPages: () => 1,
    },
    setFillColor: jest.fn(),
    setTextColor: jest.fn(),
    setFontSize: jest.fn(),
    setFont: jest.fn(),
    setDrawColor: jest.fn(),
    setLineWidth: jest.fn(),
    rect: jest.fn(),
    text: jest.fn(),
    line: jest.fn(),
    addPage: jest.fn(),
    setPage: jest.fn(),
    splitTextToSize: jest.fn((t) => [t]),
    save: jest.fn(),
  }))

  return { jsPDF }
})