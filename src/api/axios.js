import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const API = axios.create({
    baseURL: 'https://api.task-flow.com/v1',
    headers: {
        'Content-type': 'application/json',
    },
});

// auto-inject access token via reuqest interceptor
API.interceptors.request.use(
    (config) => {
        const token = useAuthStore.getState().accessToken;
        if (token) {
            config.headers.Authorization = 'Bearer ${token}';
        }
        return config;
    },
    (error) => Promise.reject(error)
)

// auto refresh session on 401 via responce interceptor 
API.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                const currentRefreshToken = useAuthStore.getState().refreshToken;
                // post request of auth to get refresh token
                const response = await axios.post('https://api.task-flow.com/v1/auth/refresh', {
                    refreshToken: currentRefreshToken,
                });

                const { accessToken, refreshToken, user } = response.data;
                useAuthStore.getState().setAuth(accessToken, refreshToken, user);
                originalRequest.headers.Authorization = 'Bearer ${accessToken}';
                return API(originalRequest);

            }
            catch (refreshError) {
                useAuthStore.getState().logout();
                return Promise.reject(refreshError)
            }
        }
        return Promise.reject(error);
    }
);

export default API;
