import React from 'react';
import './Sidebar.css';

const ContentArea = () => {
  return (
    <div className="content">
      <iframe name="iframe_content" src="/home" frameBorder="0"></iframe>
    </div>
  );
};

export default ContentArea;
