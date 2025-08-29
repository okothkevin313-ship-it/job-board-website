import express from 'express';
import cors from 'cors';
import { jobs, blogPosts, services, appliedJobIds, newsletterSubscribers } from './data';
import { generateCvContent, optimizeCvContent } from './geminiService';
import type { Job } from '../../types';

const app = express();
const port = 3000;

app.use(cors());
// Fix: Explicitly provide a path to resolve a TypeScript overload error with express.json().
// This ensures TypeScript correctly interprets express.json() as middleware.
app.use(express.json());

// --- Job Routes ---
app.get('/api/jobs', (req, res) => {
  res.json(jobs);
});

app.post('/api/jobs', (req, res) => {
  const newJobData = req.body;
  const newJob: Job = {
    ...newJobData,
    id: Date.now(),
    applyUrl: `https://example.com/apply/${Date.now()}`
  };
  jobs.unshift(newJob);
  res.status(201).json(newJob);
});

app.delete('/api/jobs/:id', (req, res) => {
  const jobId = parseInt(req.params.id, 10);
  // Fix: Cannot reassign an imported variable. Mutate the array in place.
  const jobIndex = jobs.findIndex(job => job.id === jobId);
  if (jobIndex > -1) {
    jobs.splice(jobIndex, 1);
    res.status(204).send();
  } else {
    res.status(404).json({ message: 'Job not found' });
  }
});

// --- Application Routes ---
app.get('/api/applications', (req, res) => {
    // In a real app, this would be tied to a user session
    res.json(Array.from(appliedJobIds));
});

app.post('/api/applications', (req, res) => {
    const { jobId } = req.body;
    if (typeof jobId !== 'number') {
        return res.status(400).json({ message: 'Invalid jobId' });
    }
    appliedJobIds.add(jobId);
    res.status(201).json({ message: 'Application successful', jobId });
});


// --- Static Content Routes ---
app.get('/api/blog', (req, res) => {
  res.json(blogPosts);
});

app.get('/api/services', (req, res) => {
  res.json(services);
});

// --- Newsletter Route ---
app.post('/api/newsletter', (req, res) => {
    const { email } = req.body;
    if (!email || typeof email !== 'string') {
        return res.status(400).json({ message: 'Email is required' });
    }
    newsletterSubscribers.add(email);
    console.log('Newsletter Subscribers:', Array.from(newsletterSubscribers));
    res.status(200).json({ message: 'Thank you for subscribing!' });
});


// --- AI Service Routes ---
app.post('/api/ai/generate-cv', async (req, res) => {
    try {
        const formData = req.body;
        const result = await generateCvContent(formData);
        res.json({ cv: result });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error instanceof Error ? error.message : 'An internal server error occurred' });
    }
});

app.post('/api/ai/optimize-cv', async (req, res) => {
    try {
        const { cvText, jobDescription } = req.body;
        if (!cvText || !jobDescription) {
            return res.status(400).json({ message: 'CV text and job description are required.' });
        }
        const result = await optimizeCvContent(cvText, jobDescription);
        res.json({ cv: result });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error instanceof Error ? error.message : 'An internal server error occurred' });
    }
});


app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});
