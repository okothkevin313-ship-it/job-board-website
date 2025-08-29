import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import JobCard from '../components/JobCard';
import type { Job, CvWriterFormData, BlogPost } from '../types';
import { geminiService } from '../services/geminiService';
import { SparklesIcon, ArrowUpOnSquareIcon, LightBulbIcon } from '@heroicons/react/24/solid';


// --- AI CV Writer Components ---

const FormInput: React.FC<{id: keyof CvWriterFormData, label: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void}> = ({ id, label, value, onChange }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label>
        <input type="text" name={id} id={id} value={value} onChange={onChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green" />
    </div>
);

const FormTextarea: React.FC<{id: keyof CvWriterFormData, label: string, value: string, onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void, rows?: number, placeholder?: string}> = ({ id, label, value, onChange, rows=3, placeholder='' }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700">{label}</label>
        <textarea name={id} id={id} value={value} onChange={onChange} rows={rows} placeholder={placeholder} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green"></textarea>
    </div>
);

const AiCvWriterSection: React.FC = () => {
    const [formData, setFormData] = useState<CvWriterFormData>({
        fullName: '', email: '', phone: '', address: '',
        summary: '', experience: '', education: '', skills: ''
    });
    const [generatedCv, setGeneratedCv] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({...prev, [name]: value}));
    };

    const handleSubmit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setGeneratedCv('');
        try {
            const cv = await geminiService.generateCvContent(formData);
            setGeneratedCv(cv);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    }, [formData]);
    
    return (
        <section>
            <div className="text-center mb-10">
                <h2 className="text-3xl sm:text-4xl font-bold text-brand-dark">AI CV Writer</h2>
                <p className="mt-2 text-gray-600">Enter your professional details, and our AI will craft a compelling CV for you.</p>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                    <h3 className="text-2xl font-semibold mb-4 text-brand-dark">Your Information</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                       <FormInput id="fullName" label="Full Name" value={formData.fullName} onChange={handleInputChange} />
                       <FormInput id="email" label="Email" value={formData.email} onChange={handleInputChange} />
                       <FormInput id="phone" label="Phone Number" value={formData.phone} onChange={handleInputChange} />
                       <FormInput id="address" label="Address (City, State)" value={formData.address} onChange={handleInputChange} />
                       <FormTextarea id="summary" label="Professional Summary" value={formData.summary} onChange={handleInputChange} placeholder="A brief 2-3 sentence summary of your career."/>
                       <FormTextarea id="experience" label="Work Experience" value={formData.experience} onChange={handleInputChange} rows={5} placeholder="List each job on a new line: Job Title at Company (MM/YYYY - MM/YYYY) - Key achievement."/>
                       <FormTextarea id="education" label="Education" value={formData.education} onChange={handleInputChange} placeholder="Degree, University (Year of Graduation)"/>
                       <FormTextarea id="skills" label="Skills" value={formData.skills} onChange={handleInputChange} placeholder="Comma-separated list of skills, e.g., React, TypeScript, Project Management"/>
                       
                       <button type="submit" disabled={isLoading} className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-green hover:bg-brand-green-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green disabled:bg-gray-400">
                           <SparklesIcon className="h-5 w-5 mr-2" />
                           {isLoading ? 'Generating...' : 'Generate CV'}
                       </button>
                    </form>
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                     <h3 className="text-2xl font-semibold mb-4 text-brand-dark">Generated CV</h3>
                     {error && <div className="p-4 mb-4 text-sm text-red-700 bg-red-100 rounded-lg" role="alert">{error}</div>}
                     {isLoading && (
                        <div className="flex justify-center items-center h-full">
                           <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-brand-green"></div>
                        </div>
                     )}
                     {generatedCv && (
                        <div className="prose prose-sm max-w-none p-4 bg-gray-50 rounded-md border h-full overflow-y-auto">
                            <pre className="whitespace-pre-wrap font-sans">{generatedCv}</pre>
                        </div>
                     )}
                     {!isLoading && !generatedCv && (
                        <div className="text-center text-gray-500 flex items-center justify-center h-full">
                            Your AI-generated CV will appear here.
                        </div>
                     )}
                </div>
            </div>
        </section>
    );
};

// --- AI CV Optimizer Section ---

const AiCvOptimizerSection: React.FC<{ jobs: Job[] }> = ({ jobs }) => {
    const [cvText, setCvText] = useState('');
    const [selectedJobId, setSelectedJobId] = useState('');
    const [optimizedCv, setOptimizedCv] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [parsingStatus, setParsingStatus] = useState<string>('');
    const [fileName, setFileName] = useState<string>('');

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setFileName(file.name);
        setCvText('');
        setOptimizedCv('');
        setError(null);
        setParsingStatus('Parsing file...');

        const reader = new FileReader();
        const fileExtension = file.name.split('.').pop()?.toLowerCase();

        if (fileExtension === 'docx' || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
            if (typeof (window as any).mammoth === 'undefined') {
                setError('Error: Word document processing library not loaded. Please refresh the page.');
                setParsingStatus('');
                return;
            }
            const mammoth = (window as any).mammoth;
            reader.onload = async (event) => {
                try {
                    const result = await mammoth.extractRawText({ arrayBuffer: event.target!.result });
                    setCvText(result.value);
                    setParsingStatus('File parsed successfully!');
                } catch (err) {
                    console.error("Error parsing DOCX:", err);
                    setError('Error parsing Word document.');
                    setParsingStatus('');
                    setFileName('');
                }
            };
            reader.readAsArrayBuffer(file);
        } else if (file.type === 'application/pdf') {
            if (typeof (window as any).pdfjsLib === 'undefined') {
                setError('Error: PDF processing library not loaded. Please refresh the page.');
                setParsingStatus('');
                return;
            }
            const pdfjsLib = (window as any).pdfjsLib;
            pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.5.136/pdf.worker.min.js`;

            reader.onload = async (event) => {
                try {
                    const pdf = await pdfjsLib.getDocument({ data: event.target!.result }).promise;
                    let content = '';
                    for (let i = 1; i <= pdf.numPages; i++) {
                        const page = await pdf.getPage(i);
                        const textContent = await page.getTextContent();
                        content += textContent.items.map((item: any) => item.str).join(' ') + '\n';
                    }
                    setCvText(content);
                    setParsingStatus('File parsed successfully!');
                } catch (err) {
                    console.error("Error parsing PDF:", err);
                    setError('Error parsing PDF file. It might be corrupted or protected.');
                    setParsingStatus('');
                    setFileName('');
                }
            };
            reader.readAsArrayBuffer(file);
        } else if (['txt', 'md'].includes(fileExtension || '') || ['text/plain', 'text/markdown'].includes(file.type)) {
            reader.onload = (event) => {
                setCvText(event.target?.result as string);
                setParsingStatus('File loaded successfully!');
            };
            reader.readAsText(file);
        } else {
            setError(`Unsupported file type. Please upload a PDF, DOCX, TXT, or MD file.`);
            setParsingStatus('');
            setFileName('');
        }
    };


    const handleSubmit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        const selectedJob = jobs.find(job => job.id.toString() === selectedJobId);

        if (!cvText || !selectedJob) {
        setError('Please provide your CV content and select a target job from the dropdown.');
        return;
        }
        setIsLoading(true);
        setError(null);
        setOptimizedCv('');
        try {
        const result = await geminiService.optimizeCvContent(cvText, selectedJob.description);
        setOptimizedCv(result);
        } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
        setIsLoading(false);
        }
    }, [cvText, selectedJobId, jobs]);
  
    return (
        <section>
            <div className="text-center mb-10">
                <h2 className="text-3xl sm:text-4xl font-bold text-brand-dark">AI CV Optimizer</h2>
                <p className="mt-2 text-gray-600">Upload your CV and select a job description to get an ATS-compliant, tailored version.</p>
            </div>
            <div className="max-w-6xl mx-auto">
                <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 mb-8">
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                        <div>
                            <label htmlFor="cv-upload" className="block text-sm font-medium text-gray-700 mb-2">Upload Your CV (.pdf, .docx, .txt)</label>
                            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                                <div className="space-y-1 text-center">
                                    <ArrowUpOnSquareIcon className="mx-auto h-12 w-12 text-gray-400" />
                                    <div className="flex text-sm text-gray-600">
                                        <label htmlFor="file-upload-optimizer" className="relative cursor-pointer bg-white rounded-md font-medium text-brand-green hover:text-brand-green-dark focus-within:outline-none">
                                            <span>Upload a file</span>
                                            <input id="file-upload-optimizer" name="file-upload-optimizer" type="file" className="sr-only" onChange={handleFileChange} accept=".pdf,.docx,.txt,.md,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" />
                                        </label>
                                        <p className="pl-1">or paste content below</p>
                                    </div>
                                    {fileName && <p className="text-xs text-gray-500 mt-1">{fileName}</p>}
                                    {parsingStatus && <p className="text-xs text-gray-500 mt-1">{parsingStatus}</p>}
                                </div>
                            </div>
                            <textarea
                                value={cvText}
                                onChange={(e) => setCvText(e.target.value)}
                                rows={8}
                                className="mt-4 w-full p-2 border border-gray-300 rounded-md"
                                placeholder={fileName ? "Parsed text will appear here once processing is complete." : "...or paste your CV content here"}
                            />
                        </div>
                        <div>
                            <label htmlFor="job-select" className="block text-sm font-medium text-gray-700">Target Job from Opportunityhub</label>
                            <select
                                id="job-select"
                                value={selectedJobId}
                                onChange={(e) => setSelectedJobId(e.target.value)}
                                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-green focus:border-brand-green"
                            >
                                <option value="" disabled>-- Select a Job --</option>
                                {jobs.map(job => (
                                    <option key={job.id} value={job.id}>
                                        {job.title} at {job.company}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="md:col-span-2">
                            <button type="submit" disabled={isLoading} className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-green hover:bg-brand-green-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green disabled:bg-ray-400">
                                <LightBulbIcon className="h-5 w-5 mr-2" />
                                {isLoading ? 'Optimizing...' : 'Optimize My CV'}
                            </button>
                        </div>
                    </form>
                </div>

                {error && <div className="p-4 mb-4 text-sm text-red-700 bg-red-100 rounded-lg" role="alert">{error}</div>}
                
                {isLoading && (
                    <div className="flex justify-center items-center p-8">
                        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-brand-green"></div>
                    </div>
                )}

                {optimizedCv && (
                    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                        <h2 className="text-2xl font-semibold mb-4 text-brand-dark">Optimized CV</h2>
                        <div className="prose prose-sm max-w-none p-4 bg-gray-50 rounded-md border h-96 overflow-y-auto">
                            <pre className="whitespace-pre-wrap font-sans">{optimizedCv}</pre>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

// --- Blog Snippet Section ---

const BlogSnippetSection: React.FC = () => {
    return (
        <section>
            <div className="text-center mb-10">
                 <h2 className="text-3xl sm:text-4xl font-bold text-brand-dark">From Our Blog</h2>
                <p className="mt-2 text-gray-600">Get the latest career tips and industry insights.</p>
            </div>
            <div className="mt-12 text-center">
                <Link
                    to="/blog"
                    className="inline-block bg-brand-green text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-brand-green-dark transition-transform transform hover:scale-105"
                >
                    View All Posts
                </Link>
            </div>
        </section>
    );
}

// --- Main HomePage Component ---

interface HomePageProps {
    jobs: Job[];
    appliedJobs: Set<number>;
    onApply: (jobId: number) => void;
}

const HomePage: React.FC<HomePageProps> = ({ jobs, appliedJobs, onApply }) => {
  return (
    <div className="space-y-20">
      <section className="text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-brand-dark">
          Find Your Next <span className="text-brand-green">Opportunity</span>
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Browse through our curated list of job openings from top companies around the world.
        </p>
      </section>

      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {jobs.map((job) => (
            <JobCard 
                key={job.id} 
                job={job}
                hasApplied={appliedJobs.has(job.id)}
                onApply={onApply}
                />
            ))}
        </div>
      </section>

      <AiCvWriterSection />
      
      <AiCvOptimizerSection jobs={jobs} />

      <BlogSnippetSection />

    </div>
  );
};

export default HomePage;
