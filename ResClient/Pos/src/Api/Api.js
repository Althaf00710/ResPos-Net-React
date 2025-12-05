import axios from 'axios';

const Api = axios.create({
  baseURL: 'https://localhost:7240/api', 
  headers: {
    'Content-Type': 'application/json',
  },
});

export default Api;
