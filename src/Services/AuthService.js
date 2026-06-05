// src/Services/AuthService.js
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

export const client = axios.create({
  baseURL: 'http://localhost:5219',  // ← Usa HTTP, no HTTPS
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function login({ email, password }) {
  const { data } = await client.post('/login', {
    Email: email,      // ← Mayúscula (tu backend espera esto)
    Password: password  // ← Mayúscula
  })
  return data.token
}

export function decodeToken(token) {
  return jwtDecode(token)
}