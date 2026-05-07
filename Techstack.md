# Project Tech Stack & Architecture

This document explains the technologies, folder structure, and architecture for the portfolio website.

The project should use modern frontend development practices.

---

# Core Stack

## Framework

- Next.js 15

---

## Routing

- App Router

Use:
app/ directory structure

Do not use:
pages/ router

---

## Language

Use:

- JavaScript

Do NOT use:

- TypeScript

All files should use:
.jsx extension where needed.

---

# Styling

## CSS Framework

- Tailwind CSS
- DaisyUI

---

## Animation

- Framer Motion

Use for:

- Fade animations
- Hover effects
- Section transitions

---

# Icons

Use:

- Lucide React

---

# Deployment

Use:

- Vercel

---

# Package Manager

Use:

- npm

---

# Folder Structure

Use the following structure:

src/
│
├── app/
│ ├── layout.js
│ ├── page.js
│ └── globals.css
│
├── components/
│ ├── Navbar.jsx
│ ├── Hero.jsx
│ ├── Marquee.jsx
│ ├── WhyHireMe.jsx
│ ├── Skills.jsx
│ ├── FeaturedProjects.jsx
│ ├── GithubActivity.jsx
│ ├── InProgressProjects.jsx
│ ├── Contact.jsx
│ └── Footer.jsx
│
├── data/
│ ├── projects.js
│ ├── skills.js
│ └── inProgressProjects.js
│
├── assets/
│ ├── images/
│ └── icons/
│
└── lib/
└── utils.js

---

# Component Architecture

Each section should be separated into reusable components.

Every section should:

- Be modular
- Be reusable
- Be independently maintainable

---

# Main Page Structure

Inside page.js:

Import all sections and render sequentially.

Example order:

1. Navbar
2. Hero
3. Marquee
4. Why Hire Me
5. Skills
6. FeaturedProjects
7. GithubActivity
8. InProgressProjects
9. Contact
10. Footer

---

# Responsive Design

The project must:

- Be mobile-first
- Be fully responsive
- Support desktop, tablet, and mobile layouts

---

# State Management

No complex state management required.

Use:

- useState
- props

Use client component only when it is required

Avoid:

- Redux
- Zustand

---

# Data Management

Store static content inside:
data/ folder

Examples:

- skills.js
- projects.js
- socialLinks.js

Avoid hardcoding repeated content directly inside components.

---

# Performance Optimization

Use:

- next/image
- next/font

Optimize:

- Images
- Fonts
- Layout shifts

---

# SEO

Use:

- Metadata API

Include:

- title
- description
- open graph metadata

---

# Accessibility

Ensure:

- Semantic HTML
- Proper aria labels
- Keyboard navigation
- Good contrast ratio

---

# GitHub Integration

GitHub section may use:

- GitHub readme stats
- GitHub contribution API
- GitHub embed cards

---

# Coding Rules

Use:

- Clean code
- Consistent naming
- Reusable components
- Proper spacing

Avoid:

- Large monolithic files
- Inline styles
- Repeated code

---

# Naming Convention

Components:
PascalCase

Example:
Hero.jsx

Variables:
camelCase

---

# Recommended Libraries

Install:

- next
- react
- react-dom
- tailwindcss
- framer-motion
- lucide-react
- react-fast-marquee

Optional:

- react-icons
- clsx

---

# UI Philosophy

The UI should prioritize:

- Simplicity
- Readability
- Developer aesthetics
- Performance
- Clean spacing

Avoid:

- Overly complex effects
- Excessive animation
- Heavy design clutter

use swipperjs / framer for hero section animation
Use icons for social icon and tech stack icons where required
Change the favicon using svg with initial "A" with an warm background
