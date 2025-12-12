import axios from 'axios';

// 1. DYNAMIC URL SELECTION
const BACKEND_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const API = axios.create({
  baseURL: BACKEND_URL,
});

export const fetchJobs = () => API.get('/jobs');
export const createJob = (newJob) => API.post('/jobs', newJob);
export const updateJobStatus = (id, status) => API.put(`/jobs/${id}`, { status });
export const deleteJob = (id) => API.delete(`/jobs/${id}`);

export default API;