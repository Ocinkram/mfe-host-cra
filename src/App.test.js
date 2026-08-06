import { render, screen } from '@testing-library/react'
import App from './App'

test('renders host shell and open-chat control', () => {
  render(<App />)
  expect(screen.getByText('mfe-host-cra')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /open chat/i })).toBeInTheDocument()
})
