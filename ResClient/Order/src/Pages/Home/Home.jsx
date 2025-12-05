import React from 'react';
import FullscreenVideo from '../../Components/Home/FullscreenVideo/FullscreenVideo';
import AddressSection from '../../Components/Home/AddressSection/AddressSection';
import FoodSection from '../../Components/Home/FoodSection/FoodSection';
import InfoSection from '../../Components/Home/InfoSection/InfoSection';
import CustomerReviews from '../../Components/Home/CustomerReviews/CustomerReviews';

const Home = () => {
  return (
    <div>
      <FullscreenVideo />
      <AddressSection />
      <FoodSection />
      <InfoSection />
      <CustomerReviews />
    </div>
  );
};

export default Home;
