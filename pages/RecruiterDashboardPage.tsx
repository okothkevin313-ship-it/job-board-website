import React, { useState } from 'react';
import type { Job } from '../types';
import { PlusCircleIcon, TrashIcon } from '@heroicons/react/24/solid';

interface RecruiterDashboardPageProps {
  jobs: Job[];
  onAddJob: (jobData: Omit<Job, 'id' | 'applyUrl'>) => void;
  onDeleteJob: (jobId: number) => void;
}

const RecruiterDashboardPage: React.FC<RecruiterDashboardPageProps> = ({ jobs, onAddJob, onDeleteJob }) => {
  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    location: '',
    type: 'Full-time' as Job['type'],
    description: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewJob(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newJob.title && newJob.company && newJob.location && newJob.description) {
      onAddJob(newJob);
      setNewJob({
        title: '',
        company: '',
        location: '',
        type: 'Full-time',
        description: '',
      });
    } else {
        alert('Please fill out all fields.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-brand-dark">Recruiter Dashboard</h1>
        <p className="mt-2 text-lg text-gray-600">Manage your job listings and post new opportunities.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <h2 className="text-2xl font-semibold mb-4 text-brand-dark">Post a New Job</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">Job Title</label>
                <input type="text" name="title" id="title" value={newJob.title} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green" required />
              </div>
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-gray-700">Company</label>
                <input type="text" name="company" id="company" value={newJob.company} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green" required />
              </div>
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
                <input type="text" name="location" id="location" value={newJob.location} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green" required />
              </div>
               <div>
                <label htmlFor="type" className="block text-sm font-medium text-gray-700">Job Type</label>
                <select name="type" id="type" value={newJob.type} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green">
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                    <option>Remote</option>
                </select>
              </div>
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">Job Description</label>
                <textarea name="description" id="description" value={newJob.description} onChange={handleInputChange} rows={4} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green" required></textarea>
              </div>
              <button type="submit" className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-green hover:bg-brand-green-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green">
                <PlusCircleIcon className="h-5 w-5 mr-2" />
                Post Job
              </button>
            </form>
          </div>
        </div>
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <h2 className="text-2xl font-semibold mb-4 text-brand-dark">Your Active Listings</h2>
            <div className="space-y-4">
              {jobs.length > 0 ? jobs.map(job => (
                <div key={job.id} className="p-4 border rounded-md flex justify-between items-center overflow-hidden">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold truncate">{job.title}</h3>
                    <p className="text-sm text-gray-600 truncate">{job.company} - {job.location}</p>
                  </div>
                  <button onClick={() => onDeleteJob(job.id)} className="p-2 text-red-500 hover:text-red-700 hover:bg-red-100 rounded-full flex-shrink-0 ml-4">
                    <TrashIcon className="h-5 w-5"/>
                  </button>
                </div>
              )) : (
                <p className="text-gray-500">You have no active job listings.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruiterDashboardPage;