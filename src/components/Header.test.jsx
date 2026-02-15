import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Header from './Header';

describe('Header Component', () => {
  it('renders a header element', () => {
    const { container } = render(<Header name="Test Blog" />);
    const header = container.querySelector('header');
    expect(header).toBeInTheDocument();
  });

  it('displays the blog name passed as prop', () => {
    render(<Header name="My Awesome Blog" />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('My Awesome Blog');
  });

  it('dynamically updates when name prop changes', () => {
    const { rerender } = render(<Header name="First Name" />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('First Name');
    
    rerender(<Header name="New Name" />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('New Name');
  });

  it('renders h1 inside header element', () => {
    const { container } = render(<Header name="Test" />);
    const header = container.querySelector('header');
    const h1 = header?.querySelector('h1');
    expect(h1).toBeInTheDocument();
  });
});
