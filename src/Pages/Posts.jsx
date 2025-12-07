import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Posts.css';

const STORAGE_KEY = 'afghan_beauty_posts';

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('همه');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        setPosts(parsed);
        setFilteredPosts(parsed);
      }
    } catch (error) {
      console.error('خطا در بارگذاری مطالب', error);
    }
  }, []);

  useEffect(() => {
    if (selectedCategory === 'همه') {
      setFilteredPosts(posts);
    } else {
      setFilteredPosts(posts.filter(p => p.category === selectedCategory));
    }
  }, [selectedCategory, posts]);

  const categories = ['همه', 'تکنولوژی', 'طراحی', 'بازاریابی', 'آموزش'];

  if (posts.length === 0) {
    return (
      <div className="posts-page">
        <div className="empty-state">
          <h1>مطالب منتشر شده</h1>
          <p>هنوز مطلبی منتشر نشده است.</p>
          <Link to="/بلاگ" className="btn btn-primary">
            شروع به نوشتن
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="posts-page">
      <header className="posts-header">
        <h1>مطالب منتشر شده</h1>
        <p>مجموعه مقالات و مطالب منتشر شده در بلاگ</p>
      </header>

      <div className="posts-filters">
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="posts-grid">
        {filteredPosts.map(post => (
          <article key={post.id} className="post-card">
            {post.featuredImage && (
              <div className="post-image">
                <img src={post.featuredImage} alt={post.title} />
              </div>
            )}
            <div className="post-content">
              <div className="post-meta">
                <span className="post-category">{post.category}</span>
                <span className="post-date">{post.date}</span>
              </div>
              <h2 className="post-title">{post.title}</h2>
              {post.excerpt && (
                <p className="post-excerpt">{post.excerpt}</p>
              )}
              <div 
                className="post-preview" 
                dangerouslySetInnerHTML={{ __html: post.content.substring(0, 200) + '...' }} 
              />
              <Link to={`/مطالب/${post.id}`} className="post-link">
                ادامه مطلب →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}


