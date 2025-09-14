import React from 'react';
import { Button } from '../components/atoms';
import { CheckIcon } from '@heroicons/react/24/outline';

const pricingPlans = [
  {
    name: 'Basic',
    price: '$29',
    features: [
      'Access to developer search',
      'Contact up to 5 developers per month',
      'Basic support',
    ],
  },
  {
    name: 'Pro',
    price: '$99',
    features: [
      'Access to developer search',
      'Unlimited developer contacts',
      'Priority support',
      'Company profile',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    features: [
      'All Pro features',
      'Dedicated account manager',
      'Custom integrations',
    ],
  },
];

const PricingPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold text-gray-900">Pricing Plans</h1>
        <p className="mt-4 text-lg text-gray-500">
          Choose the plan that's right for your business.
        </p>
      </div>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {pricingPlans.map((plan) => (
          <div key={plan.name} className="border rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-semibold">{plan.name}</h2>
            <p className="mt-4 text-4xl font-extrabold">{plan.price}</p>
            <ul className="mt-6 space-y-4">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start">
                  <CheckIcon className="flex-shrink-0 h-6 w-6 text-green-500" />
                  <span className="ml-3 text-base text-gray-500">{feature}</span>
                </li>
              ))}
            </ul>
            <Button className="mt-8 w-full">Choose Plan</Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PricingPage;