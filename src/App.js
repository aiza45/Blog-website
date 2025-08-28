import React, { useState, useEffect } from "react";
import "./App.css";

const posts = [
  {
    id: 1,
    title: "Webb Telescope's First stunning Images",
    date: "Oct 12, 2024",
    time: "6 min read",
    desc: "How the James Webb Space Telescope is revolutionizing our understanding of the early universe with its incredible infrared capabilities.",
    html: `<h2>Webb's Revolutionary Vision</h2><p>The James Webb Space Telescope has captured the most detailed images of the early universe ever seen. Its infrared capabilities allow it to peer through cosmic dust and observe the formation of the first galaxies.</p><p>Scientists are particularly excited about Webb's ability to analyze the atmospheres of exoplanets, searching for potential biosignatures that might indicate life beyond Earth.</p>`,
    category: "Astronomy",
    image: "https://cdn.mos.cms.futurecdn.net/v2/t:0,l:0,cw:1920,ch:1080,q:80,w:1920/UqKrHFjGaYQ3Fi9rACt6S9.jpg"
  },
  {
    id: 2,
    title: "Mars Colonization: Challenges & Solutions",
    date: "Sep 3, 2024",
    time: "4 min read",
    desc: "Examining the formidable obstacles to establishing a permanent human presence on the Red Planet and potential technological solutions.",
    html: `<h2>The Red Planet Frontier</h2><p>Colonizing Mars presents incredible challenges: radiation exposure, extreme temperatures, and the psychological effects of isolation. NASA and SpaceX are developing innovative solutions including underground habitats, radiation shielding, and closed-loop life support systems.</p><p>The key to success may lie in utilizing Martian resources through in-situ resource utilization (ISRU) - extracting water from ice deposits and producing oxygen from the carbon dioxide-rich atmosphere.</p>`,
    category: "Space Exploration",
    image: "https://images.unsplash.com/photo-1454789476662-53eb23ba5907?w=400"
  },
  {
    id: 3,
    title: "The Search for Alien Life Intensifies",
    date: "Aug 19, 2024",
    time: "7 min read",
    desc: "With new telescopes and detection methods, scientists are closer than ever to answering humanity's oldest question: Are we alone in the universe?",
    html: `<h2>The Cosmic Hunt for Life</h2><p>Astrobiologists are employing multiple strategies in the search for extraterrestrial life:</p><ul><li>Analyzing atmospheric biosignatures of exoplanets</li><li>Searching for technosignatures from advanced civilizations</li><li>Exploring ocean worlds like Europa and Enceladus in our own solar system</li><li>Developing new frameworks for recognizing truly alien biochemistries</li></ul><p>The discovery of even simple microbial life beyond Earth would fundamentally change our understanding of our place in the cosmos.</p>`,
    category: "Astrobiology",
    image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400"
  }
];

function App() {
  const [contrast, setContrast] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openPost, setOpenPost] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [email, setEmail] = useState("");

  const categories = ["All", ...new Set(posts.map((post) => post.category))];

  const filteredPosts = posts.filter(
    (p) =>
      (selectedCategory === "All" || p.category === selectedCategory) &&
      (p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.desc.toLowerCase().includes(search.toLowerCase()))
  );

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % posts.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Thanks for subscribing with ${email}! You'll receive cosmic updates soon.`);
      setEmail("");
    }
  };

  return (
    <div className={`container ${contrast ? "contrast" : "normal"}`}>
      {/* Header */}
      <header>
        <div className="logo-container">
          <div className={`logo ${contrast ? "contrast" : "normal"}`}>C</div>
          <div>
            <h1 className="site-title">Cosmic Chronicles</h1>
            <p className="site-subtitle">Exploring the universe one post at a time</p>
          </div>
        </div>
        
        <button 
          className="menu-toggle"
          onClick={() => setIsNavOpen(!isNavOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        
        <nav className={isNavOpen ? "open" : ""}>
          <button className="nav-btn">Home</button>
          <button className="nav-btn">About</button>
          <button className="nav-btn">Contact</button>
          <button className="new-post-btn">New Post</button>
          <button 
            className="contrast-toggle"
            onClick={() => setContrast(!contrast)}
            aria-label="Toggle contrast mode"
          >
            {contrast ? "☀️" : "🌙"}
          </button>
        </nav>
      </header>

      {/* Featured Carousel */}
      <section className="featured-section">
        <div className="featured-label">Featured Post</div>
        <div className="carousel">
          {posts.map((post, index) => (
            <div
              key={post.id}
              className={`carousel-item ${index === currentSlide ? "active" : ""}`}
            >
              <div className="carousel-content">
                <img
                  src={post.image}
                  alt={post.title}
                  className="carousel-image"
                  loading="lazy"
                />
                <div className="carousel-text">
                  <h2 className="carousel-title">{post.title}</h2>
                  <p className="carousel-desc">{post.desc}</p>
                  <div className="carousel-meta">
                    {post.date} · {post.time}
                  </div>
                  <button
                    className="read-more-btn"
                    onClick={() => setOpenPost(post)}
                  >
                    Read More
                    <span className="btn-arrow">→</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="carousel-controls">
          <button 
            className="carousel-prev"
            onClick={() => setCurrentSlide((currentSlide - 1 + posts.length) % posts.length)}
          >
            ‹
          </button>
          <div className="carousel-dots">
            {posts.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${
                  index === currentSlide ? "active" : ""
                }`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
          <button 
            className="carousel-next"
            onClick={() => setCurrentSlide((currentSlide + 1) % posts.length)}
          >
            ›
          </button>
        </div>
      </section>

      {/* Main */}
      <main>
        <section id="posts">
          {filteredPosts.map((post) => (
            <article key={post.id} className="post-card">
              <div className="post-image-container">
                <img
                  src={post.image}
                  alt={post.title}
                  className="post-image"
                  loading="lazy"
                />
                <span className="post-category">{post.category}</span>
              </div>
              <div className="post-content">
                <h3 className="post-title">{post.title}</h3>
                <p className="post-desc">{post.desc}</p>
                <div className="post-meta">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.time}</span>
                  <button 
                    className="read-post-btn"
                    onClick={() => setOpenPost(post)}
                  >
                    Read →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>

        <aside>
          <div className="sidebar-section">
            <label>Search Posts</label>
            <div className="search-container">
              <input
                placeholder="Search the cosmos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-input"
              />
              <span className="search-icon">🔍</span>
            </div>
          </div>
          <div className="sidebar-section">
            <label>Categories</label>
            <div className="categories">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`category-btn ${
                    selectedCategory === category ? "active" : ""
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                  <span className="category-count">
                    {category === "All" 
                      ? posts.length 
                      : posts.filter(p => p.category === category).length}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="sidebar-section">
            <label>Cosmic Newsletter</label>
            <p className="newsletter-text">
              Get space discoveries delivered to your inbox weekly.
            </p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input 
                placeholder="Your email" 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="email-input"
                required
              />
              <button type="submit" className="subscribe-btn">
                Subscribe
              </button>
            </form>
          </div>
        </aside>
      </main>

      <footer>
        © {new Date().getFullYear()} Cosmic Chronicles — Exploring the wonders of the universe.
      </footer>

      {openPost && (
        <div className="modal-overlay" onClick={() => setOpenPost(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="modal-close" 
              onClick={() => setOpenPost(null)}
              aria-label="Close modal"
            >
              ✕
            </button>
            <div
              className="prose"
              dangerouslySetInnerHTML={{ __html: openPost.html }}
            />
            <div className="modal-meta">
              <span className="modal-date">{openPost.date}</span>
              <span>·</span>
              <span className="modal-time">{openPost.time}</span>
              <span>·</span>
              <span className="modal-category">{openPost.category}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;