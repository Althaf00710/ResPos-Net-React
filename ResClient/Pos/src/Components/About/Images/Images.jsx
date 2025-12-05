import React, { useState, useEffect } from "react";
import { uploadCompanyImage, uploadDisplayImage, getCompanyImage, getDisplayImage } from '../../../Api/AboutApi';
import styles from './Images.module.css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencilAlt, faTimes, faUpload } from "@fortawesome/free-solid-svg-icons";

function Images() {
    const [companyImage, setCompanyImage] = useState(null);
    const [displayImage, setDisplayImage] = useState(null);
    const [editMode, setEditMode] = useState({ company: false, display: false });
    const [selectedFile, setSelectedFile] = useState(null);

    // Fetch the images on component mount
    useEffect(() => {
        fetchCompanyImage();
        fetchDisplayImage();
    }, []);

    // Fetch Company Image
    const fetchCompanyImage = async () => {
        const imageUrl = await getCompanyImage();
        setCompanyImage(imageUrl);
    };

    // Fetch Display Image
    const fetchDisplayImage = async () => {
        const imageUrl = await getDisplayImage();
        setDisplayImage(imageUrl);
    };

    // Handle File Selection
    const handleFileChange = (event) => {
        setSelectedFile(event.target.files[0]);
    };

    // Handle Company Image Upload
    const handleCompanyImageUpload = async () => {
        if (selectedFile) {
            await uploadCompanyImage(selectedFile);
            fetchCompanyImage();  // Refresh the image after upload
            setEditMode({ ...editMode, company: false });
        }
    };

    // Handle Display Image Upload
    const handleDisplayImageUpload = async () => {
        if (selectedFile) {
            await uploadDisplayImage(selectedFile);
            fetchDisplayImage();  // Refresh the image after upload
            setEditMode({ ...editMode, display: false });
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.imageSection}>
                <h2>Company Image</h2>
                {companyImage && <img src={companyImage} alt="Company" className={styles.image} />}
                {!editMode.company && (
                    <button className={styles.editButton} onClick={() => setEditMode({ ...editMode, company: true })}>
                        <FontAwesomeIcon icon={faPencilAlt} /> Edit
                    </button>
                )}
                {editMode.company && (
                    <div className={styles.uploadSection}>
                        <input type="file" onChange={handleFileChange} accept="image/*" required />
                        <button className={styles.uploadButton} onClick={handleCompanyImageUpload}>
                            <FontAwesomeIcon icon={faUpload} /> Upload
                        </button>
                        <button className={styles.cancelButton} onClick={() => setEditMode({ ...editMode, company: false })}>
                            <FontAwesomeIcon icon={faTimes} /> Cancel
                        </button>
                    </div>
                )}
            </div>

            <div className={styles.imageSection}>
                <h2>Display Image</h2>
                {displayImage && <img src={displayImage} alt="Display" className={styles.image} />}
                {!editMode.display && (
                    <button className={styles.editButton} onClick={() => setEditMode({ ...editMode, display: true })}>
                        <FontAwesomeIcon icon={faPencilAlt} /> Edit
                    </button>
                )}
                {editMode.display && (
                    <div className={styles.uploadSection}>
                        <input type="file" onChange={handleFileChange} accept="image/*" required />
                        <button className={styles.uploadButton} onClick={handleDisplayImageUpload}>
                            <FontAwesomeIcon icon={faUpload} /> Upload
                        </button>
                        <button className={styles.cancelButton} onClick={() => setEditMode({ ...editMode, display: false })}>
                            <FontAwesomeIcon icon={faTimes} /> Cancel
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Images;
