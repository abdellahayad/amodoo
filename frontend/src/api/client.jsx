import axios from 'axios';

const client = axios.create({
  baseURL: "/api", // change it with env var 
});

export default client;
