import axios from 'axios';

const API = import.meta.env.VITE_API_URL
const axiosInstance = axios.create({
    baseURL: API, // Apne backend ka URL yahan rakhen
    headers: {
        'Content-Type': 'application/json'
    }
});

// Agar JWT token use kar rahe hain toh ye interceptor kaam ayega
axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default axiosInstance;