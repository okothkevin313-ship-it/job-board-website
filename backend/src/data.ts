import type { Job, BlogPost, Service } from '../../types';

export let jobs: Job[] = [
  {
    id: 1,
    title: 'Senior Frontend Engineer',
    company: 'Innovate Inc.',
    location: 'San Francisco, CA',
    type: 'Remote',
    description: 'Lead the development of our next-gen user interface using React and TypeScript.',
    applyUrl: 'https://example.com/apply/1',
  },
  {
    id: 2,
    title: 'Product Manager',
    company: 'Solutions Co.',
    location: 'New York, NY',
    type: 'Full-time',
    description: 'Define and drive the product roadmap for our flagship SaaS platform.',
    applyUrl: 'https://example.com/apply/2',
  },
  {
    id: 3,
    title: 'UX/UI Designer',
    company: 'Creative Studio',
    location: 'Austin, TX',
    type: 'Contract',
    description: 'Design intuitive and beautiful user experiences for mobile and web applications.',
    applyUrl: 'https://example.com/apply/3',
  },
    {
    id: 4,
    title: 'Backend Developer (Python)',
    company: 'Data Driven LLC',
    location: 'Chicago, IL',
    type: 'Full-time',
    description: 'Build and maintain scalable backend services and APIs.',
    applyUrl: 'https://example.com/apply/4',
  },
   {
    id: 5,
    title: 'DevOps Engineer',
    company: 'CloudFirst',
    location: 'Seattle, WA',
    type: 'Remote',
    description: 'Manage our cloud infrastructure and CI/CD pipelines on AWS.',
    applyUrl: 'https://example.com/apply/5',
  },
   {
    id: 6,
    title: 'Marketing Specialist',
    company: 'Growth Gurus',
    location: 'Boston, MA',
    type: 'Part-time',
    description: 'Develop and execute digital marketing campaigns to drive user acquisition.',
    applyUrl: 'https://example.com/apply/6',
  }
];

export const blogPosts: BlogPost[] = [
    {
        id: 1,
        title: 'How to Ace Your Next Technical Interview',
        excerpt: 'Discover key strategies and tips to prepare for and succeed in technical interviews, from coding challenges to system design questions.',
        author: 'Jane Doe',
        date: 'October 26, 2023',
        imageUrl: 'https://picsum.photos/seed/blog1/400/300'
    },
    {
        id: 2,
        title: 'The Art of Networking in a Remote World',
        excerpt: 'Networking looks different when you\'re not in the office. Learn how to build meaningful professional connections from anywhere.',
        author: 'John Smith',
        date: 'October 22, 2023',
        imageUrl: 'https://picsum.photos/seed/blog2/400/300'
    },
    {
        id: 3,
        title: '5 Resume Mistakes That Cost You the Job',
        excerpt: 'Your resume is your first impression. Avoid these common pitfalls to make sure you stand out for the right reasons.',
        author: 'Emily White',
        date: 'October 18, 2023',
        imageUrl: 'https://picsum.photos/seed/blog3/400/300'
    }
];

export const services: Service[] = [
    { id: 1, title: 'AI CV Review', description: 'Get an instant, detailed analysis of your CV.' },
    { id: 2, title: 'Professional CV Writing', description: 'Our experts will craft a compelling, professional CV.' },
    { id: 3, title: 'LinkedIn Optimization', description: 'Enhance your LinkedIn profile to attract recruiters.' },
    { id: 4, title: 'Portfolio Optimization', description: 'Receive expert feedback to showcase your projects.' }
];

// In-memory store for applications (user-specific logic would be needed in a real app)
export let appliedJobIds: Set<number> = new Set([2, 4]);

// In-memory store for newsletter signups
export let newsletterSubscribers: Set<string> = new Set();
