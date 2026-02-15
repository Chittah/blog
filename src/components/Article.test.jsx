import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Article from './Article';

describe('Article Component', () => {
  it('renders an article element', () => {
    const { container } = render(
      <Article title="Test Title" date="Jan 1, 2026" preview="Test preview" />
    );
    const article = container.querySelector('article');
    expect(article).toBeInTheDocument();
  });

  it('displays title in h3 element', () => {
    render(<Article title="My Article Title" date="Jan 1, 2026" preview="Preview" />);
    const heading = screen.getByRole('heading', { level: 3 });
    expect(heading).toHaveTextContent('My Article Title');
  });

  it('displays date in small element', () => {
    const { container } = render(
      <Article title="Title" date="December 25, 2025" preview="Preview" />
    );
    const small = container.querySelector('small');
    expect(small).toHaveTextContent('December 25, 2025');
  });

  it('displays preview in paragraph element', () => {
    render(<Article title="Title" date="Jan 1, 2026" preview="This is a preview of the article" />);
    const paragraph = screen.getByText('This is a preview of the article');
    expect(paragraph.tagName).toBe('P');
  });

  it('dynamically updates when props change', () => {
    const { rerender } = render(
      <Article title="Old Title" date="Old Date" preview="Old Preview" />
    );
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Old Title');
    
    rerender(<Article title="New Title" date="New Date" preview="New Preview" />);
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('New Title');
    expect(screen.getByText('New Date')).toBeInTheDocument();
    expect(screen.getByText('New Preview')).toBeInTheDocument();
  });

  it('contains all required elements in correct order', () => {
    const { container } = render(
      <Article title="Title" date="Date" preview="Preview" />
    );
    const article = container.querySelector('article');
    const children = article?.children;
    
    expect(children?.[0].tagName).toBe('H3');
    expect(children?.[1].tagName).toBe('SMALL');
    expect(children?.[2].tagName).toBe('P');
  });
});
