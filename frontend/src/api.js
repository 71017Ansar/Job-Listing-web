import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const getJobs = () => axios.get(`${API_URL}/jobs`);
export const addJob = (job) => axios.post(`${API_URL}/jobs`, job);
export const updateJob = (id, job) => axios.put(`${API_URL}/jobs/${id}`, job);
export const deleteJob = (id) => axios.delete(`${API_URL}/jobs/${id}`);
