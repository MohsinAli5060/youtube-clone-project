import React from "react";
import "./Recommended.css";
// import thumbnail1 from "../../assets/thumbnail1.png";
// import thumbnail2 from "../../assets/thumbnail2.png";
// import thumbnail3 from "../../assets/thumbnail3.png";
// import thumbnail4 from "../../assets/thumbnail4.png";
// import thumbnail5 from "../../assets/thumbnail5.png";
// import thumbnail6 from "../../assets/thumbnail6.png";
// import thumbnail7 from "../../assets/thumbnail7.png";
// import thumbnail8 from "../../assets/thumbnail8.png";
import { useEffect, useState } from "react";
import "./Recommended.css";
import { API_KEY, value_converter } from "../../data"; // assuming you store key here
import moment from "moment";

const Recommended = ({ categoryId }) => {
  const [videos, setVideos] = useState([]);

  const fetchRelatedVideos = async () => {
    const search_url = `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=20&type=video&videoCategoryId=${categoryId}&key=${API_KEY}`;
    const res = await fetch(search_url);
    const data = await res.json();
    setVideos(data.items);
  };

  useEffect(() => {
    if (categoryId) {
      fetchRelatedVideos();
    }
  }, [categoryId]);
  return (
    <div className="recommended">
      {videos.map((video) => (
        <div className="site-vide-list" key={video.id.videoId}>
          <img
            src={video.snippet.thumbnails.medium.url}
            alt={video.snippet.title}
          />
          <div className="vid-info">
            <h4>{video.snippet.title}</h4>
            <p>{video.snippet.channelTitle}</p>
            <p>{moment(video.snippet.publishedAt).fromNow()}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Recommended;
