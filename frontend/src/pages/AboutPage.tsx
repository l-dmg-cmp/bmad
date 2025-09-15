import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/atoms';
import howItWorksData from '@/data/howItWorks.json';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <header className="text-center py-16 bg-white shadow-sm">
        <h1 className="text-5xl font-bold text-gray-800">Connecting Talents to Extraordinary Opportunities</h1>
        <p className="text-xl text-gray-600 mt-4">
          Our mission is to bridge the gap between innovative companies and the best developers on the market.
        </p>
      </header>

      <main className="container mx-auto px-6 py-12">
        {/* Seção para Empresas */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-center text-gray-800 mb-8">
            Find the Right Talent for Your Next Big Project
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto text-center">
            We simplify the hiring process by providing access to a qualified talent pool and enabling direct, efficient connections, so you can focus on what truly matters: building amazing products.
          </p>
        </section>

        {/* Seção para Desenvolvedores */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold text-center text-gray-800 mb-8">
            Your Next Great Opportunity Is Here
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto text-center">
            Create a profile that showcases your skills, be discovered by innovative companies, and find projects that truly motivate you. Your next big opportunity is just a few clicks away.
          </p>
        </section>

        {/* Seção "Como Funciona" */}
        <section className="bg-white p-8 rounded-lg shadow-md mb-16">
          <h2 className="text-3xl font-semibold text-center text-gray-800 mb-8">How It Works</h2>
          <div className="flex flex-col md:flex-row justify-around items-center">
            {howItWorksData.map((step, index) => (
              <div
                key={step.id}
                className={`text-center max-w-xs ${index < howItWorksData.length - 1 ? 'mb-8 md:mb-0' : ''}`}
              >
                <div className="text-3xl font-bold text-indigo-600 mb-2">{step.id}</div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Seção de CTA */}
        <section className="text-center">
          <h2 className="text-3xl font-semibold text-gray-800 mb-8">Ready to Get Started?</h2>
          <div className="flex justify-center space-x-4">
            <Link to="/register?role=developer">
              <Button variant="primary" size="lg">Join as Developer</Button>
            </Link>
            <Link to="/register?role=business">
              <Button variant="secondary" size="lg">Find Talent as Company</Button>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AboutPage;