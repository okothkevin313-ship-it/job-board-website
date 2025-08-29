import React, { useState, useEffect } from 'react';
import type { Service } from '../types';
import { SERVICES, SERVICE_ICONS } from '../constants';

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
    <div className="bg-white p-8 rounded-lg shadow-lg text-center border border-gray-200 hover:shadow-xl transition-shadow duration-300">
        <div className="flex justify-center items-center mb-4">
            {SERVICE_ICONS[service.title] || null}
        </div>
        <h3 className="text-xl font-bold text-brand-dark mb-2">{service.title}</h3>
        <p className="text-gray-600">{service.description}</p>
    </div>
);

const ServicesPage: React.FC = () => {
    const [services, setServices] = useState<Service[]>([]);
    
    useEffect(() => {
        setServices(SERVICES);
    }, []);

    return (
        <div>
            <div className="text-center mb-12">
                <h1 className="text-3xl sm:text-4xl font-bold text-brand-dark">Our Professional Services</h1>
                <p className="mt-2 text-lg text-gray-600 max-w-2xl mx-auto">
                    Leverage our expertise to stand out. We offer a range of services designed to get you noticed by recruiters and hiring managers.
                </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {services.map(service => (
                    <ServiceCard key={service.id} service={service} />
                ))}
            </div>
            
             <div className="mt-12 text-center">
                <a
                    href="#"
                    className="inline-block bg-brand-green text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-brand-green-dark transition-transform transform hover:scale-105"
                >
                    Request a Consultation
                </a>
            </div>
        </div>
    );
};

export default ServicesPage;