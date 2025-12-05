import React from 'react';
import styles from './SocialMediaPosts.module.css';

const SocialMediaPosts = () => {
  const videos = [
    "https://www.youtube.com/embed/X8Of3nf5qHY",
    "https://www.youtube.com/embed/OlKj6l-7JYo",
    "https://www.youtube.com/embed/9lIl3hXtbmA",
    "https://www.youtube.com/embed/t0J3MWrIb-U",
    "https://www.youtube.com/embed/ODB7G_7BNKM",
    "https://www.youtube.com/embed/NXqGOG4anh4"
  ];

  return (
    <div className={styles.socialMediaPosts}>
      <h2>Let's Hear What Content Creators are Sayin'</h2>
      <div className={styles.videoGrid}>
        {videos.map((videoUrl, index) => (
          <div className={styles.videoWrapper} key={index}>
            <iframe
              width="560"
              height="315"
              src={videoUrl}
              title={`YouTube video player ${index + 1}`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SocialMediaPosts;
