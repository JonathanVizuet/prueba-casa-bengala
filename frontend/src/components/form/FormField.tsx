import './FormField.css'

interface FormFieldProps {
  id: string
  label: string
  type?: 'text' | 'email' | 'textarea'
  value: string
  onChange: (value: string) => void
  error?: string
  placeholder?: string
  disabled?: boolean
}

export function FormField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  disabled = false,
}: FormFieldProps) {
  const inputProps = {
    id,
    value,
    placeholder,
    disabled,
    className: `form-field__input ${error ? 'form-field__input--error' : ''} ${disabled ? 'form-field__input--disabled' : ''}`,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange(e.target.value),
  }

  return (
    <div className="form-field">
      <label className="form-field__label" htmlFor={id}>
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea {...inputProps} rows={4} />
      ) : (
        <input {...inputProps} type={type} />
      )}
      {error && (
        <span className="form-field__error" role="alert">
          {error}
        </span>
      )}
    </div>
  )
}