import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AboutPage from './AboutPage';

describe('AboutPage', () => {
  beforeEach(() => {
    render(
      <MemoryRouter>
        <AboutPage />
      </MemoryRouter>
    );
  });

  test('renders the main title in English', () => {
    expect(screen.getByText('Connecting Talents to Extraordinary Opportunities')).toBeInTheDocument();
  });

  test('renders the subtitle in English', () => {
    expect(screen.getByText('Our mission is to bridge the gap between innovative companies and the best developers on the market.')).toBeInTheDocument();
  });

  test('renders the Companies Section title in English', () => {
    expect(screen.getByText('Find the Right Talent for Your Next Big Project')).toBeInTheDocument();
  });

  test('renders the Companies Section content in English', () => {
    expect(screen.getByText(/We simplify the hiring process/)).toBeInTheDocument();
  });

  test('renders the Developers Section title in English', () => {
    expect(screen.getByText('Your Next Great Opportunity Is Here')).toBeInTheDocument();
  });

  test('renders the Developers Section content in English', () => {
    expect(screen.getByText(/Create a profile that showcases your skills/)).toBeInTheDocument();
  });

  test('renders the How It Works Section title in English', () => {
    expect(screen.getByText('How It Works')).toBeInTheDocument();
  });

  test('renders the How It Works steps in English', () => {
    expect(screen.getByText('Developers Create Profiles')).toBeInTheDocument();
    expect(screen.getByText('Showcase their skills')).toBeInTheDocument();
    expect(screen.getByText('Companies Discover Talent')).toBeInTheDocument();
    expect(screen.getByText('Search and filter profiles')).toBeInTheDocument();
    expect(screen.getByText('Connections Happen')).toBeInTheDocument();
    expect(screen.getByText('Direct conversations for opportunities')).toBeInTheDocument();
  });

  test('renders the CTA title in English', () => {
    expect(screen.getByText('Ready to Get Started?')).toBeInTheDocument();
  });

  test('renders the CTA buttons in English', () => {
    expect(screen.getByRole('button', { name: 'Join as Developer' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Find Talent as Company' })).toBeInTheDocument();
  });
});