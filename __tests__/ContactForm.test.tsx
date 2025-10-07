import { render, screen, fireEvent } from '@testing-library/react'
import ContactPage from '../src/app/contact/page'

describe('Contact Form', () => {
  test('menampilkan error saat field kosong', () => {
    render(<ContactPage />)

    const button = screen.getByRole('button', { name: /kirim pesan/i })
    fireEvent.click(button)

    expect(screen.getByText(/nama wajib diisi/i)).toBeInTheDocument()
    expect(screen.getByText(/email wajib diisi/i)).toBeInTheDocument()
    expect(screen.getByText(/pesan tidak boleh kosong/i)).toBeInTheDocument()
  })

  test('menampilkan pesan sukses setelah submit benar', () => {
    render(<ContactPage />)

    fireEvent.change(screen.getByLabelText(/nama/i), { target: { value: 'Kinan' } })
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'kinan@example.com' } })
    fireEvent.change(screen.getByLabelText(/pesan/i), { target: { value: 'Halo dunia!' } })
    fireEvent.click(screen.getByRole('button', { name: /kirim pesan/i }))

    expect(screen.getByText(/pesan berhasil dikirim/i)).toBeInTheDocument()
  })
})
