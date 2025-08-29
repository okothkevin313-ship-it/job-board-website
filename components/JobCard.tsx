
import React from 'react';
import type { Job } from '../types';
import { MapPinIcon, BuildingOffice2Icon, ClockIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

interface JobCardProps {
  job: Job;
  hasApplied?: boolean;
  onApply?: (jobId: number) => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, hasApplied = false, onApply }) => {
  const handleApplyClick = () => {
    if (onApply) {
      onApply(job.id);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <div className="p-6 flex-grow">
        <h3 className="text-xl font-bold text-brand-dark">{job.title}</h3>
        <div className="mt-2 flex items-center text-gray-600">
            <BuildingOffice2Icon className="h-5 w-5 mr-2 text-gray-400" />
            <span>{job.company}</span>
        </div>
        <div className="mt-2 flex items-center text-gray-500 text-sm">
          <MapPinIcon className="h-4 w-4 mr-2 text-gray-400" />
          <span>{job.location}</span>
        </div>
        <div className="mt-2 flex items-center text-gray-500 text-sm">
            <ClockIcon className="h-4 w-4 mr-2 text-gray-400" />
            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                job.type === 'Remote' ? 'bg-blue-100 text-blue-800' : 
                job.type === 'Full-time' ? 'bg-green-100 text-green-800' :
                job.type === 'Contract' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'
            }`}>{job.type}</span>
        </div>
        <p className="mt-4 text-gray-600 text-sm">{job.description}</p>
      </div>
      <div className="bg-gray-50 px-6 py-4">
        {hasApplied ? (
            <div className="flex items-center justify-center w-full px-4 py-2 text-base font-medium text-green-700 bg-green-100 rounded-md">
                <CheckCircleIcon className="h-5 w-5 mr-2" />
                Applied
            </div>
        ) : (
            <a
            href={job.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleApplyClick}
            className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-brand-green text-base font-medium text-white hover:bg-brand-green-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green transition-transform transform hover:scale-105"
            >
            Apply Now
            </a>
        )}
      </div>
    </div>
  );
};

export default JobCard;
