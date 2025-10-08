import { render, screen } from '@testing-library/react'
import Navbar from '../components/Navbar'

describe('Navbar', () => {
  it('menampilkan link Home', () => {
    render(<Navbar />)
    const linkElement = screen.getByText(/Home/i)
    expect(linkElement).toBeInTheDocument()
  })
})
