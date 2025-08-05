import axios from 'axios';

// URL de la API que usamos
const API_URL = 'https://jsonplaceholder.typicode.com';

// Funcion GET, traigo los primeros 10 posts
export const getPosts = async () => {
    const res = await axios.get(`${API_URL}/posts`);
    return res.data.slice(0, 10);
};

// Funcion POST, para crear nuevos posts
export const createPost = async (title, body) => {
    const res = await axios.post(`${API_URL}/posts`, {
        title,
        body,
        userId: 1,
    });
    return res.data;
};

// Funcion PUT, para editar un post
export const updatePost = async (id, title, body) => {
    const res = await axios.put(`${API_URL}/posts/${id}`, {
        title,
        body,
        userId: 1
    });
    return res.data;
};