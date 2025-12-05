import React from 'react';
import OpenHours from '../../Components/About/OpenHours/OpenHours';
import General from '../../Components/About/General/General';
import Images from '../../Components/About/Images/Images';
import Charges from '../../Components/About/Charges/Charges';
import styles from './About.module.css';

function About() {
    return (
        <div className={styles.AboutBg}>
            <h1>Business About</h1>
            <div className={styles.horizontalContainer}>
                <OpenHours />
                <General />
            </div>
            <Charges />
            <Images />
        </div>
    );
}

export default About;
