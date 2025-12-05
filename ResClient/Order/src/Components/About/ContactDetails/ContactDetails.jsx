import React, { useState, useEffect } from 'react';
import styles from './ContactDetails.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhoneAlt, faEnvelope, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';
import { faYoutube, faTiktok, faFacebookF } from '@fortawesome/free-brands-svg-icons';
import { fetchGeneral } from '../../../API/AboutAPI';

const ContactDetails = () => {
  const [contactInfo, setContactInfo] = useState(null);

  useEffect(() => {
    const getContactInfo = async () => {
      try {
        const data = await fetchGeneral(); // Assuming fetchGeneral returns the contact info object
        setContactInfo(data);
      } catch (error) {
        console.error("Failed to fetch contact info", error);
      }
    };

    getContactInfo();
  }, []);

  if (!contactInfo) {
    return <p>Loading...</p>;
  }

  return (
    <div className={styles.contactDetails}>
      <h2>Contact Us</h2>
      <p>
        <FontAwesomeIcon icon={faMapMarkerAlt} className={styles.icon} />
        {contactInfo.address}
      </p>
      <p>
        <FontAwesomeIcon icon={faPhoneAlt} className={styles.icon} />
        Phone: {contactInfo.phone}
      </p>
      <p>
        <FontAwesomeIcon icon={faEnvelope} className={styles.icon} />
        Email: {contactInfo.email}
      </p>
      <div className={styles.socialMedia}>
        <a href="https://www.facebook.com/kbc.jaffna.3" target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faFacebookF} className={styles.icon} />
          KBC Jaffna
        </a>
        <a href="https://www.tiktok.com/discover/kbc-restaurant-jaffna" target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faTiktok} className={styles.icon} />
          KBC Chicken
        </a>
      </div>
      <div className={styles.map}>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126755.67638139926!2d79.8478500664553!3d6.927078537373167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afe53c967cf2521%3A0x701378a5335147b5!2sKBC%20hotel%20and%20restaurant%20PVT%20LTD!5e0!3m2!1sen!2slk!4v1628779636752!5m2!1sen!2slk"
          width="500"
          height="250"
          allowFullScreen=""
          loading="lazy"
          title="KBC Hotel and Restaurant Location"
        ></iframe>
      </div>
    </div>
  );
};

export default ContactDetails;
