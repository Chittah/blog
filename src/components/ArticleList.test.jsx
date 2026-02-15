import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ArticleList from './ArticleList';

describe('ArticleList Component', () => {
  const mockPosts = [
    { id: 1, title: 'First Post', date: 'Jan 1, 2026', preview: 'First preview' },
    { id: 2, title: 'Second Post', date: 'Jan 2, 2026', preview: 'Second preview' },
    { id: 3, title: 'Third Post', date: 'Jan 3, 2026', preview: 'Third preview' },
  ];

  it('renders a main element', () => {
    const { container } = render(<ArticleList posts={mockPosts} />);
    const main = container.querySelector('main');
    expect(main).toBeInTheDocument();
  });

  it('renders correct number of Article components', () => {
    const { container } = render(<ArticleList posts={mockPosts} />);
    const articles = container.querySelectorAll('article');
    expect(articles).toHaveLength(3);
  });

  it('passes correct props to each Article component', () => {
    render(<ArticleList posts={mockPosts} />);
    
    expect(screen.getByText('First Post')).toBeInTheDocument();
    expect(screen.getByText('Second Post')).toBeInTheDocument();
    expect(screen.getByText('Third Post')).toBeInTheDocument();
    
    expect(screen.getByText('Jan 1, 2026')).toBeInTheDocument();
    expect(screen.getByText('First preview')).toBeInTheDocument();
  });

  it('assigns unique key attributes to each Article', () => {
    const { container } = render(<ArticleList posts={mockPosts} />);
    const articles = container.querySelectorAll('article');
    
    // Keys are internal to React, but we can verify unique content
    expect(articles[0]).toHaveTextContent('First Post');
    expect(articles[1]).toHaveTextContent('Second Post');
    expect(articles[2]).toHaveTextContent('Third Post');
  });

  it('renders empty main when no posts provided', () => {
    const { container } = render(<ArticleList posts={[]} />);
    const main = container.querySelector('main');
    const articles = container.querySelectorAll('article');
    
    expect(main).toBeInTheDocument();
    expect(articles).toHaveLength(0);
  });

  it('dynamically updates when posts prop changes', () => {
    const initialPosts = [
      { id: 1, title: 'Post 1', date: 'Date 1', preview: 'Preview 1' }
    ];
    const newPosts = [
      { id: 1, title: 'Post 1', date: 'Date 1', preview: 'Preview 1' },
      { id: 2, title: 'Post 2', date: 'Date 2', preview: 'Preview 2' }
    ];
    
    const { container, rerender } = render(<ArticleList posts={initialPosts} />);
    expect(container.querySelectorAll('article')).toHaveLength(1);
    
    rerender(<ArticleList posts={newPosts} />);
    expect(container.querySelectorAll('article')).toHaveLength(2);
    expect(screen.getByText('Post 2')).toBeInTheDocument();
  });
});
