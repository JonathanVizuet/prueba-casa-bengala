import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { RegistrationForm } from '../components/form/RegistrationForm'
import * as registrationService from '../services/registration.service'

vi.mock('../config/event.config', () => ({
  EVENT_CONFIG: {
    registration: {
      successMessage: '¡Registro exitoso! Te esperamos el 25 de Abril.',
    },
  },
}))

describe('RegistrationForm', () => {
  beforeEach(() => vi.clearAllMocks())

  it('should render all fields and submit button', () => {
    render(<RegistrationForm />)
    expect(screen.getByLabelText('Nombre completo')).toBeInTheDocument()
    expect(screen.getByLabelText('Correo electrónico')).toBeInTheDocument()
    expect(screen.getByLabelText('¿Qué esperas del evento?')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Confirmar registro' })).toBeInTheDocument()
  })

  it('should show validation errors on empty submit', async () => {
    render(<RegistrationForm />)
    fireEvent.click(screen.getByRole('button', { name: 'Confirmar registro' }))
    await waitFor(() => {
      expect(screen.getByText('El nombre debe tener al menos 2 caracteres.')).toBeInTheDocument()
      expect(screen.getByText('Ingresa un correo electrónico válido.')).toBeInTheDocument()
      expect(screen.getByText('El mensaje debe tener al menos 10 caracteres.')).toBeInTheDocument()
    })
  })

  it('should show error on invalid email', async () => {
    render(<RegistrationForm />)
    fireEvent.change(screen.getByLabelText('Nombre completo'), {
      target: { value: 'Jonathan Vizuet' },
    })
    fireEvent.change(screen.getByLabelText('Correo electrónico'), {
      target: { value: 'not-an-email' },
    })
    fireEvent.change(screen.getByLabelText('¿Qué esperas del evento?'), {
      target: { value: 'Me interesa aprender sobre IA.' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Confirmar registro' }))
    await waitFor(() => {
      expect(screen.getByText('Ingresa un correo electrónico válido.')).toBeInTheDocument()
    })
  })

  it('should call submitRegistration with correct payload', async () => {
    const mockSubmit = vi.spyOn(registrationService, 'submitRegistration').mockResolvedValue({
      id: 1,
      name: 'Jonathan Vizuet',
      email: 'jvizuetr@gmail.com',
      registered_at: '2026-04-11T14:30:00',
    })

    render(<RegistrationForm />)
    fireEvent.change(screen.getByLabelText('Nombre completo'), {
      target: { value: 'Jonathan Vizuet' },
    })
    fireEvent.change(screen.getByLabelText('Correo electrónico'), {
      target: { value: 'jvizuetr@gmail.com' },
    })
    fireEvent.change(screen.getByLabelText('¿Qué esperas del evento?'), {
      target: { value: 'Me interesa aprender sobre IA.' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Confirmar registro' }))

    await waitFor(() => {
      expect(mockSubmit).toHaveBeenCalledWith({
        name: 'Jonathan Vizuet',
        email: 'jvizuetr@gmail.com',
        message: 'Me interesa aprender sobre IA.',
      })
    })
  })

  it('should show success state after successful submit', async () => {
    vi.spyOn(registrationService, 'submitRegistration').mockResolvedValue({
      id: 1,
      name: 'Ana Martínez',
      email: 'ana@empresa.com',
      registered_at: '2026-04-11T14:30:00',
    })

    render(<RegistrationForm />)
    fireEvent.change(screen.getByLabelText('Nombre completo'), {
      target: { value: 'Ana Martínez' },
    })
    fireEvent.change(screen.getByLabelText('Correo electrónico'), {
      target: { value: 'ana@empresa.com' },
    })
    fireEvent.change(screen.getByLabelText('¿Qué esperas del evento?'), {
      target: { value: 'Me interesa aprender sobre IA.' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Confirmar registro' }))

    await waitFor(() => {
      expect(screen.getByText('¡Registro exitoso!')).toBeInTheDocument()
      expect(screen.getByText('¡Registro exitoso! Te esperamos el 25 de Abril.')).toBeInTheDocument()
    })
  })
})