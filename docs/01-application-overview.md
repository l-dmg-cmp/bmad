# 01: Application Overview

## Introduction

This document provides a comprehensive overview of the talent marketplace application, a Ruby on Rails platform designed to connect skilled developers with businesses seeking technical talent. The platform facilitates the entire hiring process, from discovery and communication to payment and contract management.

The primary goal of this documentation is to serve as a detailed reference for the planned migration to a new technology stack: a Java Spring Boot backend and a React frontend with Bootstrap for styling, while maintaining the existing PostgreSQL database.

## Core Purpose

The application's core purpose is to create a seamless and efficient marketplace for technical talent. It aims to solve the challenges of sourcing, vetting, and hiring developers by providing a centralized platform with the following key value propositions:

- **For Developers:** A place to showcase their skills, experience, and availability to a curated list of businesses.
- **For Businesses:** A streamlined way to find, hire, and manage freelance or full-time developers.

## High-Level Architecture

The application is a monolithic Ruby on Rails application. Here's a breakdown of its key architectural components:

- **Backend:** Ruby on Rails 7
- **Frontend:** Hotwire (Turbo and Stimulus), ViewComponent for reusable UI components, and Tailwind CSS for styling.
- **Database:** PostgreSQL
- **Background Jobs:** Sidekiq for asynchronous tasks like sending emails and notifications.
- **Payments:** Stripe integration for handling payments between businesses and developers.
- **Authentication:** Devise for user authentication and session management.

## Key Modules and Functionalities

The application is comprised of several key modules that work together to provide a feature-rich experience:

| Module | Description |
| :--- | :--- |
| **User Management** | Handles registration, authentication, and profile management for both Developers and Businesses. |
| **Developer Profiles** | Allows developers to create detailed profiles, including skills, experience, location, and availability. |
| **Business Profiles** | Enables businesses to create company profiles and post job opportunities (implicitly or explicitly). |
| **Messaging System** | A real-time messaging feature for communication between developers and businesses. |
| **Hiring Agreements** | A system for creating, signing, and managing hiring contracts. |
| **Payment Integration** | Secure payment processing via Stripe for project milestones or salaries. |
| **Admin Panel** | A dedicated interface for platform administrators to manage users, content, and system settings. |
| **Referral System** | A feature to encourage user growth through referrals. |
| **Notifications** | In-app and email notifications to keep users informed of important events. |

## Technology Stack Summary

| Category | Technology | Purpose |
| :--- | :--- | :--- |
| **Backend Framework** | Ruby on Rails 7 | Core application logic, API, and server-side rendering. |
| **Frontend Framework** | Hotwire (Turbo, Stimulus) | Modern, responsive user interfaces without writing much custom JavaScript. |
| **UI Components** | ViewComponent | Reusable, testable UI components within the Rails framework. |
| **Styling** | Tailwind CSS | A utility-first CSS framework for rapid UI development. |
| **Database** | PostgreSQL | Primary data store for all application data. |
| **Authentication** | Devise | User authentication and session management. |
| **Payments** | Stripe | Payment processing for subscriptions and hiring. |
| **Background Jobs** | Sidekiq | Asynchronous task processing. |

This overview serves as a starting point for the more detailed documentation that will follow. The subsequent documents will delve deeper into the database schema, data models, API endpoints, and UI components.