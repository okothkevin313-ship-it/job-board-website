import type { Job, BlogPost, Service, CvWriterFormData } from '../types';

const API_BASE_URL = 'http://localhost:3000/api';

const handleResponse = async (response: Response) => {
    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'An unknown error occurred' }));
        throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }
    if (response.status === 204) { // No Content
        return;
    }
    return response.json();
};

const getJobs = (): Promise<Job[]> => {
    return fetch(`${API_BASE_URL}/jobs`).then(handleResponse);
};

const addJob = (jobData: Omit<Job, 'id' | 'applyUrl'>): Promise<Job> => {
    return fetch(`${API_BASE_URL}/jobs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(jobData),
    }).then(handleResponse);
};

const deleteJob = (jobId: number): Promise<void> => {
    return fetch(`${API_BASE_URL}/jobs/${jobId}`, {
        method: 'DELETE',
    }).then(handleResponse);
};

const getAppliedJobs = (): Promise<number[]> => {
    return fetch(`${API_BASE_URL}/applications`).then(handleResponse);
};

const applyToJob = (jobId: number): Promise<{ message: string; jobId: number }> => {
    return fetch(`${API_BASE_URL}/applications`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobId }),
    }).then(handleResponse);
};

const getBlogPosts = (): Promise<BlogPost[]> => {
    return fetch(`${API_BASE_URL}/blog`).then(handleResponse);
};

const getServices = (): Promise<Service[]> => {
    return fetch(`${API_BASE_URL}/services`).then(handleResponse);
};

const subscribeToNewsletter = (email: string): Promise<{ message: string }> => {
    return fetch(`${API_BASE_URL}/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
    }).then(handleResponse);
};

const generateCv = (formData: CvWriterFormData): Promise<{ cv: string }> => {
    return fetch(`${API_BASE_URL}/ai/generate-cv`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
    }).then(handleResponse);
};

const optimizeCv = (cvText: string, jobDescription: string): Promise<{ cv: string }> => {
    return fetch(`${API_BASE_URL}/ai/optimize-cv`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cvText, jobDescription }),
    }).then(handleResponse);
};

export const apiService = {
    getJobs,
    addJob,
    deleteJob,
    getAppliedJobs,
    applyToJob,
    getBlogPosts,
    getServices,
    subscribeToNewsletter,
    generateCv,
    optimizeCv,
};
