import axios from 'axios';
import { API_CONFIG } from '../config/api';

export const serviceinstance = axios.create({
  baseURL: API_CONFIG.servicesUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const wcfInstance = axios.create({
  baseURL: API_CONFIG.wcfUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});
