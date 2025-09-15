import NewsItem from "./NewsItem";
import { useEffect, useState } from "react";

const NewsBoard = ({category}) => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const apiKey = "91291a64fcf2493e993d3cf8a49f96c8";  
    const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${apiKey}`;

    fetch(url)
      .then((response) => response.json())
      .then((data) => setArticles(data.articles || []))
      .catch((err) => console.error("Fetch error:", err));
  }, [category]);

  return (
    <div>
      <h2 className="text-center">
        Latest <span className="badge bg-danger">News</span>
      </h2>
      {articles.map((news, index) => (
        <NewsItem
          key={index}
          title={news.title}
          description={news.description}
          src={news.urlToImage || "https://via.placeholder.com/150"} // ✅ fallback image
          url={news.url}
        />
      ))}
    </div>
  );
};

export default NewsBoard;
