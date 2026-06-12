import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/v1/interview` : 'http://localhost:3000/api/v1/interview',
    withCredentials: true
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const generateReport = async (formData) => {
    const response = await api.post('/generate-report', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });
    return response.data;
};

export const getHistory = async () => {
    const response = await api.get('/history');
    return response.data;
};

export const getReportById = async (id) => {
    const response = await api.get(`/report/${id}`);
    return response.data;
};
