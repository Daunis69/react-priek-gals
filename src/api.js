// Laravel API adrese (no .env datnes)
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

export async function getData(path) {
  const response = await fetch(API_URL + path)

  if (!response.ok) {
    throw new Error('Neizdevās ielādēt datus')
  }

  return response.json()
}
