import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api/'
});

export const fetchProfile = () => api.get('profile/');
export const fetchSkills = () => api.get('skills/');
export const fetchExperience = () => api.get('experience/');
export const fetchProjects = () => api.get('projects/');
export const fetchCertifications = () => api.get('certifications/');
export const fetchEducation = () => api.get('education/');
export const submitContact = (data) => api.post('contact/', data);

export default api;
