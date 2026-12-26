import React from 'react';
import MyBlog from './MyBlog';
import ImageSlider from './ImageSlider';

function Home() {
  return (
    <div className="space-y-8">
      <ImageSlider />
      <MyBlog />
    </div>
  );
}

export default Home;
