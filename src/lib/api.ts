import axios from 'axios';
import { BACKEND_URL } from '../config';

const api = axios.create({
  baseURL: BACKEND_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export function setAuthToken(token: string | null) {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
}

export async function signIn(email: string, password: string) {
  const response = await api.post('/user/signin', { email, password });
  return response.data;
}

export async function signUp(data: {
  email: string;
  firstname: string;
  lastname: string;
  password: string;
}) {
  const response = await api.post('/user/signup', data);
  return response.data;
}

export async function fetchProjects() {
  const response = await api.get('/projects');
  return response.data;
}

export async function createProject(prompt: string) {
  const response = await api.post('/projects', { prompt });
  return response.data;
}

export default api;
