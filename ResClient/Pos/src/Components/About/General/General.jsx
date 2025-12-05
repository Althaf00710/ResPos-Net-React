import React, { useState, useEffect } from "react";
import { fetchGeneral, updateGeneral } from "../../../Api/AboutApi"; // Example API functions
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencilAlt, faSave, faTimes } from "@fortawesome/free-solid-svg-icons";
import styles from './General.module.css';

function General() {
    const [details, setDetails] = useState({
        address: "",
        phone: "",
        email: ""
    });
    const [isEditing, setIsEditing] = useState(false);
    const [editedDetails, setEditedDetails] = useState(details);

    // Fetch initial general details from the API
    useEffect(() => {
        const getDetails = async () => {
            try {
                const response = await fetchGeneral();
                setDetails(response);
                setEditedDetails(response);
            } catch (error) {
                console.error("Error fetching general details:", error);
            }
        };
        getDetails();
    }, []);

    // Handle input change for editable fields
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEditedDetails({
            ...editedDetails,
            [name]: value
        });
    };

    // Handle the click event to save updates
    const handleSaveClick = async () => {
        try {
            await updateGeneral(editedDetails);
            setDetails(editedDetails); // Update the displayed details with edited values
            setIsEditing(false);
        } catch (error) {
            console.error("Error updating general details:", error);
        }
    };

    // Handle cancel click to reset edits
    const handleCancelClick = () => {
        setEditedDetails(details); // Reset edits back to original details
        setIsEditing(false);
    };

    // Handle edit click
    const handleEditClick = () => {
        setIsEditing(true);
    };

    return (
        <div className={styles.generalDetails}>
            <h2>General Details</h2>
            <form className={styles.generalDetailsForm}>
                <div className={styles.formGroup}>
                    <label>Address:</label>
                    <input
                        type="text"
                        name="address"
                        value={editedDetails.address}
                        onChange={handleInputChange}
                        readOnly={!isEditing}
                        className={!isEditing ? styles.readOnly : ""}
                    />
                </div>
                <div className={styles.formGroup}>
                    <label>Phone:</label>
                    <input
                        type="text"
                        name="phone"
                        value={editedDetails.phone}
                        onChange={handleInputChange}
                        readOnly={!isEditing}
                        className={!isEditing ? styles.readOnly : ""}
                    />
                </div>
                <div className={styles.formGroup}>
                    <label>Email:</label>
                    <input
                        type="email"
                        name="email"
                        value={editedDetails.email}
                        onChange={handleInputChange}
                        readOnly={!isEditing}
                        className={!isEditing ? styles.readOnly : ""}
                    />
                </div>
            </form>
            {isEditing ? (
                <>
                    <button className={styles.saveButton} onClick={handleSaveClick}>
                        <FontAwesomeIcon icon={faSave} /> Save
                    </button>
                    <button className={styles.cancelButton} onClick={handleCancelClick}>
                        <FontAwesomeIcon icon={faTimes} /> Cancel
                    </button>
                </>
            ) : (
                <button className={styles.editButton} onClick={handleEditClick}>
                    <FontAwesomeIcon icon={faPencilAlt} /> Edit
                </button>
            )}
        </div>
    );
}

export default General;
