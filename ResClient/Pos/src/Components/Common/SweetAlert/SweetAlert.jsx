import React from 'react';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const ErrorQuestion = ({ title, text, icon}) => {
    const MySwal = withReactContent(Swal);
    
    MySwal.fire({
        title: title,
        text: text,
        icon: icon,
        showConfirmButton: false,
        timer: 1500
    }).then((result) => {
        // Do nothing on confirm
    });
};
export default ErrorQuestion;
