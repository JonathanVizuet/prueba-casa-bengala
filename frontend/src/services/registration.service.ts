const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string

export interface RegistrationPayload {
  name: string
  email: string
  message: string
}

export interface RegistrationResponse {
  id: number
  name: string
  email: string
  registered_at: string
}

export type SubmitStatus = 'idle' | 'loading' | 'success' | 'error'

interface ApiError {
  detail: string | { loc: string[]; msg: string; type: string }[]
}

function parseErrorMessage(error: ApiError): string {
  if (typeof error.detail === 'string') {
    return error.detail
  }

  if (Array.isArray(error.detail)) {
    return error.detail.map(e => e.msg).join(', ')
  }

  return 'Error inesperado. Intenta de nuevo.'
}

export async function submitRegistration(
  payload: RegistrationPayload
): Promise<RegistrationResponse> {
  const response = await fetch(`${API_BASE_URL}/registrations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    const error: ApiError = await response.json()
    throw new Error(parseErrorMessage(error))
  }

  return response.json()
}