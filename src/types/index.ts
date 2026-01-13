export interface User {
  id: string
  email: string
  created_at: string
}

export interface Service {
  id: string
  title: string
  description: string
  icon: string
  features: string[]
}

export interface ContactForm {
  name: string
  email: string
  company?: string
  message: string
}
