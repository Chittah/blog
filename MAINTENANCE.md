# Maintenance and Extension Guide

## Maintenance Tasks

### Regular Updates

1. **Update Dependencies**
   ```bash
   npm update
   npm audit fix
   ```

2. **Check for Security Vulnerabilities**
   ```bash
   npm audit
   ```

3. **Update React and Vite**
   ```bash
   npm install react@latest react-dom@latest
   npm install -D vite@latest
   ```

### Code Quality

1. **Run Linter**
   ```bash
   npm run lint
   ```

2. **Fix Linting Issues**
   ```bash
   npm run lint -- --fix
   ```

## Common Modifications

### Adding New Features

#### 1. Add Search Functionality

Create `src/components/SearchBar.jsx`:
```javascript
import { useState } from 'react';

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <input
      type="text"
      placeholder="Search posts..."
      value={query}
      onChange={handleSearch}
    />
  );
}

export default SearchBar;
```

Update `App.jsx`:
```javascript
const [searchQuery, setSearchQuery] = useState('');

const filteredPosts = posts.filter(post =>
  post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
  post.content.toLowerCase().includes(searchQuery.toLowerCase())
);

// Pass filteredPosts to BlogList instead of posts
```

#### 2. Add Tags/Categories

Update blog post data structure:
```javascript
{
  id: 1,
  title: "Post Title",
  // ... other fields
  tags: ["React", "JavaScript", "Web Dev"]
}
```

Create `src/components/Tag.jsx`:
```javascript
function Tag({ label }) {
  return <span className="tag">{label}</span>;
}
```

#### 3. Add Dark Mode

Create `src/hooks/useDarkMode.js`:
```javascript
import { useState, useEffect } from 'react';

export function useDarkMode() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('dark-mode', isDark);
  }, [isDark]);

  return [isDark, setIsDark];
}
```

Add toggle button in Header:
```javascript
function Header({ isDark, setIsDark }) {
  return (
    <header>
      {/* ... existing content */}
      <button onClick={() => setIsDark(!isDark)}>
        {isDark ? '☀️' : '🌙'}
      </button>
    </header>
  );
}
```

### Backend Integration

#### Connect to API

Replace hardcoded posts with API fetch:

```javascript
import { useState, useEffect } from 'react';

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://your-api.com/posts')
      .then(response => response.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    // ... rest of component
  );
}
```

#### Add Post Creation

Create `src/components/PostForm.jsx`:
```javascript
import { useState } from 'react';

function PostForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    excerpt: '',
    content: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      id: Date.now(),
      date: new Date().toISOString()
    });
    setFormData({ title: '', author: '', excerpt: '', content: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title"
        value={formData.title}
        onChange={(e) => setFormData({...formData, title: e.target.value})}
      />
      {/* Add other fields */}
      <button type="submit">Create Post</button>
    </form>
  );
}
```

### Performance Optimization

#### 1. Lazy Loading Components

```javascript
import { lazy, Suspense } from 'react';

const BlogList = lazy(() => import('./components/BlogList'));

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BlogList posts={posts} />
    </Suspense>
  );
}
```

#### 2. Memoization

```javascript
import { useMemo } from 'react';

function BlogList({ posts, searchQuery }) {
  const filteredPosts = useMemo(() => {
    return posts.filter(post =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [posts, searchQuery]);

  // ... rest of component
}
```

#### 3. Code Splitting

```javascript
// vite.config.js
export default {
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom']
        }
      }
    }
  }
}
```

## Styling Modifications

### Change Theme Colors

Create a theme configuration file:

`src/config/theme.js`:
```javascript
export const theme = {
  colors: {
    primary: '#667eea',
    secondary: '#764ba2',
    text: '#333',
    background: '#f7fafc',
    white: '#ffffff'
  },
  fonts: {
    main: "'Segoe UI', sans-serif",
    heading: "'Georgia', serif"
  },
  breakpoints: {
    mobile: '768px',
    tablet: '1024px'
  }
};
```

Use CSS variables:

`src/index.css`:
```css
:root {
  --color-primary: #667eea;
  --color-secondary: #764ba2;
  --color-text: #333;
  --color-background: #f7fafc;
}

.header {
  background: linear-gradient(135deg, 
    var(--color-primary) 0%, 
    var(--color-secondary) 100%);
}
```

## Testing

### Add Unit Tests

Install testing library:
```bash
npm install -D @testing-library/react @testing-library/jest-dom vitest jsdom
```

Create `src/components/__tests__/BlogPost.test.jsx`:
```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import BlogPost from '../BlogPost';

describe('BlogPost', () => {
  const mockPost = {
    id: 1,
    title: 'Test Post',
    author: 'Test Author',
    date: '2026-02-14',
    excerpt: 'Test excerpt',
    content: 'Test content'
  };

  it('renders post title', () => {
    render(<BlogPost {...mockPost} />);
    expect(screen.getByText('Test Post')).toBeInTheDocument();
  });

  it('toggles content on button click', () => {
    render(<BlogPost {...mockPost} />);
    const button = screen.getByText('Read More →');
    fireEvent.click(button);
    expect(screen.getByText('Test content')).toBeInTheDocument();
  });
});
```

## Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Netlify

1. Connect your Git repository
2. Build command: `npm run build`
3. Publish directory: `dist`

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to GitHub Pages

```bash
npm install -D gh-pages
```

Add to `package.json`:
```json
{
  "homepage": "https://username.github.io/blog",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

Update `vite.config.js`:
```javascript
export default {
  base: '/blog/'
}
```

## Troubleshooting

### Common Issues

**Issue**: Components not rendering
- **Solution**: Check console for errors, verify imports

**Issue**: Styles not applying
- **Solution**: Ensure CSS files are imported, check class names

**Issue**: Build fails
- **Solution**: Run `npm install`, check node version (use 16+)

**Issue**: Hot reload not working
- **Solution**: Restart dev server, check Vite config

## Best Practices

1. **Component Structure**: Keep components small and focused
2. **State Management**: Lift state up when needed, consider Context API for global state
3. **Props Validation**: Always use PropTypes or TypeScript
4. **CSS Organization**: One CSS file per component
5. **File Naming**: Use PascalCase for components, camelCase for utilities
6. **Comments**: Document complex logic and component purposes
7. **Git Commits**: Make small, descriptive commits
8. **Code Review**: Review changes before merging

## Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [MDN Web Docs](https://developer.mozilla.org)
- [CSS-Tricks](https://css-tricks.com)

## Getting Help

1. Check console for error messages
2. Review component documentation in DESIGN.md
3. Search for similar issues online
4. Ask in React community forums

## Version History

Keep track of major changes:

- **v1.0.0** - Initial release with basic blog functionality
- Add versions as you make significant updates
