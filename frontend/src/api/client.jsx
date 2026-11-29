import axios from 'axios';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // change it with env var 
});

export default client;
