import axios from 'axios';

export const client = axios.create({
  baseURL: 'https://localhost:5173',
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function login({ email, password }) {
  const { data } = await client.post('/login', {
    email,
    password
  })

  return data.token
}