// import React from 'react';
import { Hero } from '../components/home/Hero';
import { Features } from '../components/home/Features';
import { HowItWorks } from '../components/home/HowItWorks';

export default function LandingPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Hero />
            <Features />
            <HowItWorks />
        </div>
    );
}
