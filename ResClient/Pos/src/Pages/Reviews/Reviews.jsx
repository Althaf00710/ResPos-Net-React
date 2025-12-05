import React from 'react';
import ReviewsTable from '../../Components/Reviews/ReviewsTable';
import styles from './Reviews.module.css'

function Reviews() {
    return(
        <div className={styles.ReviewsContainer}> 
            <ReviewsTable/>
        </div>
    )
}

export default Reviews;