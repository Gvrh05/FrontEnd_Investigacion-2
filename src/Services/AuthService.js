import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

export const client = axios.create({
  baseURL: 'https://backendinvestigacion2-production.up.railway.app',
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function login({ email, password }) {
  const { data } = await client.post('/login', {
    Email: email,     
    Password: password  
  })
  return data.token
}


export function decodeToken(token) {
  return jwtDecode(token)
}