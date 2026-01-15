import axios, { type AxiosInstance, type AxiosRequestConfig } from "axios";
class ApiClient {

    private apiClient: AxiosInstance;

    constructor() {
        this.apiClient = axios.create({
            baseURL: 'http://localhost:8080/api',
            withCredentials: true,
            headers: {
                'Content-Type': 'application/json'
            }
        })
    }

    getInstance(): AxiosInstance {
        return this.apiClient;
    }

    async get<T>(url: string, config?: AxiosRequestConfig) {
        const response = await this.apiClient.get<T>(url, config);
        return response?.data;
    }

    async post<T>(url: string, data?: any, config?: AxiosRequestConfig) {
        const response = await this.apiClient.post<T>(url, data, config);
        return response?.data;
    }

    async put<T>(url: string, data?: any, config?: AxiosRequestConfig) {
        const response = await this.apiClient.put<T>(url, data, config);
        return response?.data;
    }

    async patch<T>(url: string, data?: any, config?: AxiosRequestConfig) {
        const response = await this.apiClient.patch<T>(url, data, config);
        return response?.data;
    }

    async delete<T>(url: string, config?: AxiosRequestConfig) {
        const response = await this.apiClient.delete<T>(url, config);
        return response?.data;
    }
}

export const apiClient = new ApiClient();