import axios from 'axios';

export const BASE_URL = import.meta.env.VITE_API_URL || "https://api.enmmey.com/rj";
const API_BASE_URL = `${BASE_URL}/api`;

/**
 * Formats image URL to handle both relative paths and absolute URLs (like Cloudinary)
 */
export const getImageUrl = (path) => {
    if (!path) return '/assets/placeholder.svg';
    if (path.startsWith('http://') || path.startsWith('https://')) return path;
    return `${BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
};

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to include the JWT token in headers
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor to auto-unwrap the { success, data } envelope
// The backend wraps ALL responses in { success: true, data: { ... } }
// Without this, every call site would need to read response.data.data instead of response.data
apiClient.interceptors.response.use(
    (response) => {
        // If the backend returned our standard envelope, unwrap it
        const body = response.data;
        if (body && typeof body === 'object' && 'success' in body && 'data' in body) {
            response.data = body.data;
        }
        return response;
    },
    (error) => {
        // On 401, clear stale token and notify AuthContext
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            window.dispatchEvent(new Event('auth:unauthorized'));
        }
        return Promise.reject(error);
    }
);

export default apiClient;
