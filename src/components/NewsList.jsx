import React, { useEffect, useState } from "react";
import axios from "axios";
import "./NewsList.css"; // ✅ Custom CSS for theme

const NewsList = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get(
          `https://newsapi.org/v2/everything?q=basketball&language=en&sortBy=publishedAt&pageSize=20&apiKey=e6bd3b770617485b8e802e79c5b118da`
        );
        setArticles(res.data.articles);
      } catch (err) {
        console.error("Error fetching news:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  return (
    <div className="news-page">
      <div className="container py-5 text-center text-light">
        <h1 className="mb-3">Basketball News</h1>
        <p className="mb-5">Stay updated with the latest basketball news around the globe</p>

        {loading ? (
          <div>
            <div className="display-1 mb-3">🏀</div>
            <h3>Loading News...</h3>
          </div>
        ) : (
          <div className="row g-4">
            {articles.map((article, index) => (
              <div className="col-12" key={index}>
                <div className="news-card shadow-lg">
                  {article.urlToImage && (
                    <img
                      src={article.urlToImage}
                      alt={article.title}
                      className="news-image"
                    />
                  )}
                  <div className="news-content">
                    <h3 className="news-title">{article.title}</h3>
                    <p className="news-description">{article.description}</p>
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-warning mt-3"
                    >
                      Read More
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsList;
