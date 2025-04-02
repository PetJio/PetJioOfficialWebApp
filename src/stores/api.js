import axios from 'axios';
const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL });

const formDataURL = [
    'https://aimlvideogeneroter.storylimo.com/process_pdf',
    'https://aimlvideogeneroter.storylimo.com/process_mp3_to_text',
    'user/profile/avatar',
    'https://aimlvideogeneroter.storylimo.com/process-pdf-audio',
    'https://aimlvideogeneroter.storylimo.com/appelavenlab/process_pdf',
    'https://aimlvideogeneroter.storylimo.com/video_pdf/convert',
];
api.interceptors.request.use((req) => {
    let userTokenData;
    try {
        userTokenData = JSON.parse(localStorage.getItem('seneriToken'));
    } catch (error) {
        userTokenData = null;
    }
    let token = userTokenData && userTokenData.token ? userTokenData.token : null;
    // Temp Hack to make formData work
    req.headers['Content-Type'] = 'application/json';
    // req.headers['Content-Type'] = 'multipart/form-data';

    if (formDataURL.includes(req.url)) {
        req.headers['Content-Type'] = 'multipart/form-data';
    }
    if (token) {
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && [401, 403].includes(error.response.status)) {
            localStorage.removeItem('seneriToken');
        }
        return Promise.reject(error);
    }
);

export default api;
