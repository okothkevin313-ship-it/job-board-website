import React, { useState, useCallback } from 'react';
import type { CvWriterFormData } from '../types';
// Fix: Import geminiService object instead of a non-existent named export.
import { geminiService } from '../services/geminiService';
import { SparklesIcon } from '@heroicons/react/24/solid';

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


const CvWriterPage: React.FC = () => {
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
            // Fix: Call generateCvContent from the geminiService object.
            const cv = await geminiService.generateCvContent(formData);
            setGeneratedCv(cv);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    }, [formData]);

    return (
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
                <h1 className="text-3xl sm:text-4xl font-bold text-brand-dark">AI CV Writer</h1>
                <p className="mt-2 text-gray-600">Enter your professional details, and our AI will craft a compelling CV for you.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                    <h2 className="text-2xl font-semibold mb-4 text-brand-dark">Your Information</h2>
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
                     <h2 className="text-2xl font-semibold mb-4 text-brand-dark">Generated CV</h2>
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
        </div>
    );
};

export default CvWriterPage;