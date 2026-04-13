import { useState } from 'react'
import { FormField } from './FormField'
import { submitRegistration, SubmitStatus } from '../../services/registration.service'
import { EVENT_CONFIG } from '../../config/event.config'
import './RegistrationForm.css'

interface FormData {
  name: string
  email: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {}

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'El nombre debe tener al menos 2 caracteres.'
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!data.email.trim() || !emailRegex.test(data.email)) {
    errors.email = 'Ingresa un correo electrónico válido.'
  }

  if (!data.message.trim() || data.message.trim().length < 10) {
    errors.message = 'El mensaje debe tener al menos 10 caracteres.'
  }

  return errors
}

export function RegistrationForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle')
  const [serverError, setServerError] = useState<string>('')

  const isLoading = submitStatus === 'loading'
  const isSuccess = submitStatus === 'success'

  function handleFieldChange(field: keyof FormData) {
    return (value: string) => {
      setFormData(prev => ({ ...prev, [field]: value }))
      if (errors[field]) {
        setErrors(prev => ({ ...prev, [field]: undefined }))
      }
    }
  }

  async function handleSubmit() {
    setServerError('')
    const validationErrors = validateForm(formData)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setSubmitStatus('loading')

    try {
      await submitRegistration(formData)
      setSubmitStatus('success')
    } catch (error) {
      setSubmitStatus('error')
      setServerError(
        error instanceof Error ? error.message : 'Error inesperado. Intenta de nuevo.'
      )
    }
  }

  if (isSuccess) {
    return (
      <div className="registration-form registration-form--success">
        <div className="registration-form__success-icon">✓</div>
        <h3 className="registration-form__success-title">¡Registro exitoso!</h3>
        <p className="registration-form__success-message">
          {EVENT_CONFIG.registration.successMessage}
        </p>
      </div>
    )
  }

  return (
    <div className="registration-form">
      <div className="registration-form__fields">
        <FormField
          id="name"
          label="Nombre completo"
          value={formData.name}
          onChange={handleFieldChange('name')}
          error={errors.name}
          placeholder="Ana Romero"
          disabled={isLoading}
        />
        <FormField
          id="email"
          label="Correo electrónico"
          type="email"
          value={formData.email}
          onChange={handleFieldChange('email')}
          error={errors.email}
          placeholder="ana@empresa.com"
          disabled={isLoading}
        />
        <FormField
          id="message"
          label="¿Qué esperas del evento?"
          type="textarea"
          value={formData.message}
          onChange={handleFieldChange('message')}
          error={errors.message}
          placeholder="Me interesa aprender sobre..."
          disabled={isLoading}
        />
      </div>

      {serverError && (
        <p className="registration-form__server-error" role="alert">
          {serverError}
        </p>
      )}

      <button
        className={`registration-form__submit ${isLoading ? 'registration-form__submit--loading' : ''}`}
        onClick={handleSubmit}
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <span className="registration-form__spinner" />
            Enviando...
          </>
        ) : (
          'Confirmar registro'
        )}
      </button>
    </div>
  )
}