import axios from 'axios';

const API_BASE_URL = 'http://localhost:9090/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authAPI = {
  login: (credentials) => api.post('/users/login', credentials),
  register: (userData) => api.post('/users/register', userData),
  getUsers: () => api.get('/users/'),
};

export const courseAPI = {
  getAll: () => api.get('/courses/'),
  getById: (id) => api.get(`/courses/${id}`),
  create: (courseData) => api.post('/courses/add', courseData),
};

export const categoryAPI = {
  getAll: () => api.get('/categories/'),
  create: (categoryData) => api.post('/categories/add', categoryData),
};

export const enrollmentAPI = {
  enroll: (enrollmentData) => api.post('/enrollments/enroll', enrollmentData),
  getUserEnrollments: (userId) => api.get(`/enrollments/user/${userId}`),
};

export default api;
