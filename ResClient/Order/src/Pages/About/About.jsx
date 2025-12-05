import React from "react";
import BodyWrapper from '../../Components/About/BodyWrapper/BodyWrapper';
import FullscreenImage from '../../Components/About/FullscreenImage/FullscreenImage';
import AboutUsSection from "../../Components/About/AboutSection/AboutUsSection";
import OpeningHoursTable from '../../Components/About/OpeningHoursTable/OpeningHoursTable';
import ContactDetails from '../../Components/About/ContactDetails/ContactDetails';
import SocialMediaPosts from '../../Components/About/SocialMediaPosts/SocialMediaPosts';
import styles from './About.module.css';

function About() {
    return (
        <BodyWrapper>
          <FullscreenImage />
          <AboutUsSection />
          <div className={styles.splitSection}>
            <OpeningHoursTable />
            <ContactDetails />
          </div>
          <SocialMediaPosts />
        </BodyWrapper>
    );
}

export default About;
