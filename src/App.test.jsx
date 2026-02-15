import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  it('renders the blog with Header component displaying the blog name', () => {
    render(<App />);
    const heading = screen.getByRole('heading', { level: 1, name: /my personal blog/i });
    expect(heading).toBeInTheDocument();
  });

  it('renders the About component with image and description', () => {
    render(<App />);
    const image = screen.getByAltText('blog logo');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', 'https://via.placeholder.com/215');
    
    const aboutText = screen.getByText(/welcome to my blog/i);
    expect(aboutText).toBeInTheDocument();
  });

  it('renders ArticleList with multiple Article components', () => {
    render(<App />);
    
    // Check for article titles
    expect(screen.getByText('Getting Started with React')).toBeInTheDocument();
    expect(screen.getByText('The Art of Writing Clean Code')).toBeInTheDocument();
    expect(screen.getByText('Understanding JavaScript Promises')).toBeInTheDocument();
  });

  it('renders article dates correctly', () => {
    render(<App />);
    
    expect(screen.getByText('February 10, 2026')).toBeInTheDocument();
    expect(screen.getByText('February 8, 2026')).toBeInTheDocument();
    expect(screen.getByText('February 5, 2026')).toBeInTheDocument();
  });

  it('renders article previews correctly', () => {
    render(<App />);
    
    expect(screen.getByText(/React is a powerful JavaScript library/i)).toBeInTheDocument();
    expect(screen.getByText(/Writing clean, maintainable code/i)).toBeInTheDocument();
    expect(screen.getByText(/Asynchronous programming can be tricky/i)).toBeInTheDocument();
  });

  it('verifies all articles are rendered in article elements', () => {
    const { container } = render(<App />);
    const articles = container.querySelectorAll('article');
    expect(articles).toHaveLength(3);
  });
});
