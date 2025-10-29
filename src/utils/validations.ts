export const required = (value: string) => !!value || 'This field is required'

export const emailRules = (value: string) => {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return pattern.test(value) || 'Invalid email format'
}
