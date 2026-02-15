import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import About from './About';

describe('About Component', () => {
  it('renders an aside element', () => {
    const { container } = render(<About image="test.jpg" about="Test about text" />);
    const aside = container.querySelector('aside');
    expect(aside).toBeInTheDocument();
  });

  it('displays image with correct src from prop', () => {
    render(<About image="https://example.com/logo.png" about="About text" />);
    const image = screen.getByAltText('blog logo');
    expect(image).toHaveAttribute('src', 'https://example.com/logo.png');
  });

  it('has accessible alt attribute on image', () => {
    render(<About image="test.jpg" about="About text" />);
    const image = screen.getByAltText('blog logo');
    expect(image).toBeInTheDocument();
  });

  it('displays about text from prop', () => {
    render(<About image="test.jpg" about="This is my blog description" />);
    expect(screen.getByText('This is my blog description')).toBeInTheDocument();
  });

  it('dynamically updates when props change', () => {
    const { rerender } = render(<About image="old.jpg" about="Old text" />);
    expect(screen.getByText('Old text')).toBeInTheDocument();
    
    rerender(<About image="new.jpg" about="New text" />);
    expect(screen.getByText('New text')).toBeInTheDocument();
    expect(screen.getByAltText('blog logo')).toHaveAttribute('src', 'new.jpg');
  });

  it('renders paragraph inside aside element', () => {
    const { container } = render(<About image="test.jpg" about="Test" />);
    const aside = container.querySelector('aside');
    const paragraph = aside?.querySelector('p');
    expect(paragraph).toBeInTheDocument();
  });
});
