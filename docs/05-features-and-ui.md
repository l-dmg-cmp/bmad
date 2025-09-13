# 05: Features and User Interface

## Introduction

This document provides an overview of the core features of the talent marketplace application, the typical user flows, and the structure of the user interface. The application's frontend is built with Ruby on Rails, using Hotwire (Turbo and Stimulus) for interactivity and ViewComponent for a component-based architecture.

This documentation is intended to guide the frontend team in rebuilding the user interface using React and Bootstrap, ensuring a consistent user experience and feature parity.

## Core Features

### For Developers

- **Profile Creation and Management:** Developers can create detailed profiles showcasing their skills, experience, location, availability, and social links.
- **Job Discovery:** Developers can browse and search for businesses that are hiring.
- **Messaging:** Developers can communicate with businesses through a real-time messaging system.
- **Public Profile:** Developers have a shareable public profile page.

### For Businesses

- **Profile Creation:** Businesses can create profiles to attract developers.
- **Developer Search:** Businesses can search for developers using a variety of filters, including specialties, role levels, location, and availability.
- **Messaging:** Businesses can initiate conversations with developers.
- **Hiring Agreements:** Businesses can create and manage hiring agreements with developers.
- **Subscription Management:** Businesses can manage their subscription plans for accessing premium features.

### Platform-wide

- **Admin Panel:** A comprehensive dashboard for administrators to manage users, conversations, and other platform settings.
- **Notifications:** In-app and email notifications for important events like new messages and profile views.
- **Referral System:** A system to reward users for referring new developers and businesses.

## User Flows

### Developer Onboarding

1.  **Sign Up:** A user signs up as a developer.
2.  **Create Profile:** The user is guided through the process of creating their developer profile.
3.  **Set Availability:** The developer sets their `search_status` to indicate their availability.
4.  **Browse Businesses:** The developer can now browse and search for businesses.

### Business Onboarding and Hiring

1.  **Sign Up:** A user signs up as a business.
2.  **Create Profile:** The user creates a profile for their company.
3.  **Subscribe:** The business subscribes to a plan to access developer search and messaging.
4.  **Search for Developers:** The business searches for developers using various filters.
5.  **Initiate Conversation:** The business sends a message to a developer they are interested in.
6.  **Hiring Agreement:** If both parties agree, a hiring agreement is signed.

## User Interface Architecture

The application's UI is built on a component-based architecture using the **ViewComponent** library for Ruby on Rails. This approach promotes reusability and maintainability.

### Key UI Components

The `app/components` directory contains a wide range of reusable components, including:

- **`AvatarComponent`**: Renders user avatars.
- **`BadgeComponent`**: Displays badges for developer skills or achievements.
- **`Developer::CardComponent`**: The main component for displaying a developer's summary in search results.
- **`NavBar::UserComponent` / `NavBar::GuestComponent`**: The main navigation bar for logged-in and logged-out users.
- **`ToastMessageComponent`**: For displaying flash messages and other notifications.
- **Admin Components:** A dedicated set of components for building the admin interface, found in `app/components/admin`.

The UI is styled using **Tailwind CSS**, a utility-first CSS framework that allows for rapid development and customization.

This overview of the features and UI will be critical for the React team to understand the scope of the frontend migration. The component-based architecture of the Rails application should translate well to a React implementation.