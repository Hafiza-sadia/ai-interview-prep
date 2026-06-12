import axios from "axios"; //

// Axios Instance banana (Line 4-7)
// Isse base URL aur cookies configuration globally set ho jati hain
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
    withCredentials: true
});

// ✅ Added: Request Interceptor to add Token in Headers
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// 1. Register Function (Line 9-24)
export async function register({ name, email, password }) {
    const response = await api.post('/auth/register', {
        name, 
        email, 
        password
    });
    return response.data;
}

// 2. Login Function (Line 26-40)
export async function login({ email, password }) {
    const response = await api.post('/auth/login', {
        email, 
        password
    });
    return response.data;
}

// 3. Logout Function (Line 42-52)
export async function logout() {
    // Logout ke liye body empty {} bhej rahe hain
    const response = await api.post('/auth/logout', {});
    return response.data;
}

// 4. getMe Function (Line 54-66)
// Yeh function check karta hai ki user logged in hai ya nahi aur uska data lata hai
export async function getMe() {
    const response = await api.get('/auth/profile'); // Changed from /auth/me to /auth/profile to match backend
    return response.data;
}