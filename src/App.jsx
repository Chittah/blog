import Header from './components/Header'
import About from './components/About'
import ArticleList from './components/ArticleList'
import './App.css'

function App() {
  const posts = [
    {
      id: 1,
      title: "Getting Started with React",
      date: "February 10, 2026",
      preview: "React is a powerful JavaScript library for building user interfaces. In this post, we'll explore the basics of React and why it's become so popular..."
    },
    {
      id: 2,
      title: "The Art of Writing Clean Code",
      date: "February 8, 2026",
      preview: "Writing clean, maintainable code is an essential skill for any developer. Let's dive into some best practices that will make your code more readable..."
    },
    {
      id: 3,
      title: "Understanding JavaScript Promises",
      date: "February 5, 2026",
      preview: "Asynchronous programming can be tricky, but JavaScript Promises make it much easier. Learn how to handle async operations effectively..."
    }
  ];

  return (
    <div className="app">
      <Header name="My Personal Blog" />
      <About 
        image="https://via.placeholder.com/215" 
        about="Welcome to my blog! Here I share my thoughts on web development, programming, and technology."
      />
      <ArticleList posts={posts} />
    </div>
  )
}

export default App
