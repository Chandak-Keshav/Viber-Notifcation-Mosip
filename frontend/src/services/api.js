import axios from 'axios';

const apiInstance = axios.create({
    baseURL: 'http://localhost:8080/api/messages', // Ensure no trailing slash
});

const scheduleMessage = (message) => apiInstance.post('', message); // Remove trailing slash from endpoint

const API_BASE_URL = '/api/messages';

export const sendMessage = async (message) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/send`, { text: message });
        return response.data;
    } catch (error) {
        console.error('Error sending message:', error);
        throw error;
    }
};

const api = {
    scheduleMessage,
};

export default api;