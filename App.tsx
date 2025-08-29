import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BlogPage from './pages/BlogPage';
import ServicesPage from './pages/ServicesPage';
import RecruiterDashboardPage from './pages/RecruiterDashboardPage';
import MyApplicationsPage from './pages/MyApplicationsPage';
import type { Job } from './types';
import { JOBS, APPLIED_JOB_IDS } from './constants';

const App: React.FC = () => {
  const [userRole, setUserRole] = useState<'jobSeeker' | 'recruiter'>('jobSeeker');
  const [jobs, setJobs] = useState<Job[]>(JOBS);
  const [appliedJobs, setAppliedJobs] = useState<Set<number>>(new Set(APPLIED_JOB_IDS));
  const [isLoading, setIsLoading] = useState(false); // Kept for potential async client operations

  const addJob = useCallback(async (newJobData: Omit<Job, 'id' | 'applyUrl'>) => {
    const newJob: Job = {
        ...newJobData,
        id: Date.now(),
        applyUrl: `https://example.com/apply/${Date.now()}`,
    };
    setJobs(prevJobs => [newJob, ...prevJobs]);
  }, []);

  const applyToJob = useCallback(async (jobId: number) => {
    setAppliedJobs(prev => new Set(prev).add(jobId));
  }, []);
  
  const deleteJob = useCallback(async (jobId: number) => {
    setJobs(prevJobs => prevJobs.filter(job => job.id !== jobId));
  }, []);


  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen bg-brand-light text-brand-dark">
        <Header userRole={userRole} setUserRole={setUserRole} />
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {isLoading ? (
             <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-brand-green"></div>
             </div>
          ) : (
            <Routes>
              <Route path="/" element={<HomePage jobs={jobs} appliedJobs={appliedJobs} onApply={applyToJob} />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/my-applications" element={<MyApplicationsPage jobs={jobs.filter(job => appliedJobs.has(job.id))} />} />
              <Route path="/recruiter-dashboard" element={<RecruiterDashboardPage jobs={jobs} onAddJob={addJob} onDeleteJob={deleteJob} />} />
            </Routes>
          )}
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;