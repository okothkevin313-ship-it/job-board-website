import React from 'react';
import JobCard from '../components/JobCard';
import type { Job } from '../types';

interface MyApplicationsPageProps {
  jobs: Job[];
}

const MyApplicationsPage: React.FC<MyApplicationsPageProps> = ({ jobs }) => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-brand-dark">My Applications</h1>
        <p className="mt-2 text-lg text-gray-600">Here are the jobs you've applied for. Good luck!</p>
      </div>
      
      {jobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {jobs.map(job => (
            <JobCard key={job.id} job={job} hasApplied={true} />
          ))}
        </div>
      ) : (
        <div className="text-center bg-white p-8 rounded-lg shadow-md border">
          <h2 className="text-2xl font-semibold text-brand-dark">No Applications Yet</h2>
          <p className="mt-2 text-gray-600">You haven't applied to any jobs yet. Head over to the homepage to find your next opportunity!</p>
        </div>
      )}
    </div>
  );
};

export default MyApplicationsPage;