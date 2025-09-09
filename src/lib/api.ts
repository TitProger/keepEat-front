import axios from 'axios';

const baseURL = (import.meta as any).env?.VITE_API_URL ?? 'http://localhost:3000';

export const api = axios.create({
    baseURL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

export type ApiError = {
    message?: string;
    error?: string;
    statusCode?: number;
};



