import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const DeleteConfirmation = ({ title, text, confirmAction, itemType }) => {
  const MySwal = withReactContent(Swal);

  const showConfirmation = () => {
    MySwal.fire({
      title: title || "Are you sure?",
      text: text || "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        confirmAction();
        MySwal.fire({
          title: "Deleted!",
          text: `${itemType} has been deleted successfully.`,
          icon: "success",
        });
      }
    });
  };

  return showConfirmation;
};

export default DeleteConfirmation;
