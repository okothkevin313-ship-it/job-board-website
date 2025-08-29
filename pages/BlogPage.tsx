import React, { useState, useEffect } from 'react';
import type { BlogPost } from '../types';
import { BLOG_POSTS } from '../constants';

const BlogPostCard: React.FC<{ post: BlogPost }> = ({ post }) => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow duration-300">
        <img className="h-56 w-full object-cover" src={post.imageUrl} alt={post.title} />
        <div className="p-6">
            <h3 className="text-xl font-bold text-brand-dark mb-2">{post.title}</h3>
            <p className="text-gray-500 text-sm mb-3">{post.author} - {post.date}</p>
            <p className="text-gray-600 mb-4">{post.excerpt}</p>
            <a href="#" className="font-medium text-brand-green hover:text-brand-green-dark">Read more &rarr;</a>
        </div>
    </div>
);

const BlogPage: React.FC = () => {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    
    useEffect(() => {
        setPosts(BLOG_POSTS);
    }, []);

    return (
        <div>
            <div className="text-center mb-12">
                <h1 className="text-3xl sm:text-4xl font-bold text-brand-dark">Career Insights Blog</h1>
                <p className="mt-2 text-lg text-gray-600">Tips, tricks, and advice to help you advance your career.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map(post => (
                    <BlogPostCard key={post.id} post={post} />
                ))}
            </div>
        </div>
    );
};

export default BlogPage;