import React, { useEffect, useState } from "react";
import "./Feed.css";
import { API_KEY } from "../../data"; // Make sure API_KEY is exported correctly
import { Link } from "react-router-dom";

const Feed = ({ category }) => {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    const videoList_url = `https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&part=snippet&maxResults=50&type=video&q=${category}`;

    try {
      const res = await fetch(videoList_url);
      const json = await res.json();
      setData(json.items);
    } catch (error) {
      console.error("Fetch failed:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [category]);

  return (
    
    <div className="feed">
      {data.map((item, index) => {
        const videoId = item.id.videoId;
        const snippet = item.snippet;

        return (
          <Link to={`/video/${category}/${videoId}`} className="card" key={videoId}>
            <img src={snippet.thumbnails.high.url} alt={snippet.title} />
            <h2>{snippet.title}</h2>
            <h3>{snippet.channelTitle}</h3>
            <p>{new Date(snippet.publishedAt).toLocaleDateString()}</p>
          </Link>
        );
      })}
    </div>
  );
};

export default Feed;
