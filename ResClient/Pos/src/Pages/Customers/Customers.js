import React from 'react';
import CustomerTable from '../../Components/Customers/CustomerTable';
import styles from './Customers.module.css'

function Customers() {
    return(
        <div className={styles.CustomerBackground}>
            <CustomerTable/>
        </div>
        
    )
}

export default Customers;