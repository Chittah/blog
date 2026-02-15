# Personal Blog - Design Document

## Problem Statement
Create a personal blog application where users can view blog posts with a clean, modern interface.

## Component Tree Architecture

```
App (Root Component)
├── Header
│   ├── Logo/Title
│   └── Navigation Links
├── BlogList
│   └── BlogPost (multiple instances)
│       ├── Title
│       ├── Author & Date
│       ├── Excerpt
│       └── Read More Link
└── Footer
    ├── Copyright Info
    └── Social Links
```

## Component Descriptions

### 1. App Component
- **Purpose**: Root component that manages the overall application state
- **State**: Blog posts data
- **Responsibilities**: 
  - Fetches/stores blog post data
  - Passes data to child components
  - Manages overall layout

### 2. Header Component
- **Purpose**: Display blog title and navigation
- **Props**: None (static content)
- **Features**:
  - Blog title/logo
  - Navigation menu (Home, About, Contact)
  - Responsive design

### 3. BlogList Component
- **Purpose**: Container for all blog posts
- **Props**: 
  - `posts` (array of blog post objects)
- **Responsibilities**:
  - Maps through posts array
  - Renders BlogPost component for each post
  - Handles empty state

### 4. BlogPost Component
- **Purpose**: Display individual blog post preview
- **Props**:
  - `id` (number)
  - `title` (string)
  - `author` (string)
  - `date` (string)
  - `excerpt` (string)
  - `content` (string)
- **Features**:
  - Expandable content (show more/less)
  - Formatted date display
  - Clean card layout

### 5. Footer Component
- **Purpose**: Display footer information
- **Props**: None (static content)
- **Features**:
  - Copyright notice
  - Social media links
  - Contact information

## Data Structure

```javascript
{
  id: number,
  title: string,
  author: string,
  date: string (ISO format),
  excerpt: string,
  content: string,
  tags: array of strings (optional)
}
```

## Styling Approach
- Modern, clean design
- Responsive layout (mobile-first)
- Color scheme: Professional and readable
- Typography: Clear hierarchy

## Features
- Display list of blog posts
- Expand/collapse full blog content
- Responsive design
- Clean, professional UI
