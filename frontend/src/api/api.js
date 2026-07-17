import axios from 'axios';

// When deployed on Vercel with multiple services, both frontend and backend share
// the same domain, so API calls default to relative path '/api'.
const baseURL = import.meta.env.VITE_API_URL || import.meta.env.VITE_BACKEND_URL || '/api';

const API = axios.create({
  baseURL,
});

API.interceptors.request.use((config) => {
  const userInfo = localStorage.getItem('userInfo');
  if (userInfo) {
    try {
      const { token } = JSON.parse(userInfo);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (e) {
      console.error('Error parsing stored userInfo token:', e);
    }
  }
  return config;
});

export default API;
