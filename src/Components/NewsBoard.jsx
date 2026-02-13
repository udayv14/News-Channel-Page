import { useEffect, useState } from "react";
import Newsitems from "./Newsitems";

export default function NewsBoard({ category }) {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    let url;

    
    const predefined = ["business", "sports", "technology", "entertainment", "general"];
    if (predefined.includes(category.toLowerCase())) {
      url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${
        import.meta.env.VITE_API_KEY
      }`;
    } else {
  
      url = `https://newsapi.org/v2/everything?q=${category}&apiKey=${
        import.meta.env.VITE_API_KEY
      }`;
    }

    fetch(url)
      .then((response) => response.json())
      .then((data) => setArticles(data.articles || []))
      .catch((error) => console.error("Error fetching news:", error));
  }, [category]);

  return (
    <div className="container">
      <h2 className="text-center my-3">
        Latest <span className="badge bg-danger">News</span>
      </h2>
      <div className="row">
        {articles.length > 0 ? (
          articles.map((news, index) => (
            <Newsitems
              key={index}
              title={news.title}
              description={news.description}
              src={news.urlToImage}
              url={news.url}
            />
          ))
        ) : (
          <p className="text-center">Loading news...</p>
        )}
      </div>
    </div>
  );
}
