import React from 'react';
import Navbar from '../component/Navber';
import Hero from '../component/Hero';
import PopularServices from '../component/PopularServices';
import FeaturedWorkers from '../component/FeaturedWorkers';
import HowItWorks from '../component/HowItWorks';
import CustomerReviews from '../component/CustomerReviews';
import StatsSection from '../component/StatsSection';
import ModernCTASection from '../component/ModernCTASection';
import ModernFooter from '../component/ModernFooter';

const Home = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Hero></Hero>
            <PopularServices></PopularServices>
            <FeaturedWorkers></FeaturedWorkers>
            <HowItWorks></HowItWorks>
            <CustomerReviews></CustomerReviews>
            <StatsSection></StatsSection>
            <ModernCTASection></ModernCTASection>
            <ModernFooter></ModernFooter>
        </div>
    );
};

export default Home;
