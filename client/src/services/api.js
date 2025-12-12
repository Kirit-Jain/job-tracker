import axios from 'axios'

const API = axios.create({
    baseURL: "http://localhost:5000/api",
});

export const fetchJobs = () => API.get('/jobs');
export const createJob = (newJob) => API.post('/jobs', newJob);
export const updateJobStatus = (id, status) => API.put(`/jobs/${id}`, { status });
export const deleteJob = (id) => API.delete(`/jobs/${id}`);

export default API;