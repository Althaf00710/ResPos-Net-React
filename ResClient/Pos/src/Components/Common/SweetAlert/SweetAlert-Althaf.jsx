import React from 'react';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const SweetAlert = ({ title, text, icon}) => {
    const MySwal = withReactContent(Swal);
    
    return MySwal.fire({
        title: title,
        text: text,
        icon: icon,
    }).then((result) => {
        // Do nothing on confirm
    });
};
export default SweetAlert;
