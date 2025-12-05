import React, { useState, useEffect } from "react";
import { fetchDays, updateDays } from "../../../Api/AboutApi";
import styles from './OpenHours.module.css';
import ToggleButton from "../../Common/ToggleButton/ToggleButton";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPencilAlt, faSave, faTimes } from '@fortawesome/free-solid-svg-icons';

function OpenHours() {
    const [days, setDays] = useState({});
    const [isEditing, setIsEditing] = useState(false);
    const [editedDays, setEditedDays] = useState({});

    useEffect(() => {
        const getDays = async () => {
            try {
                const response = await fetchDays();
                setDays(response);
                setEditedDays(parseTimeRanges(response));
            } catch (error) {
                console.error("Error fetching days:", error);
            }
        };
        getDays();
    }, []);

    const parseTimeRanges = (data) => {
        const parsed = {};
        for (const day in data) {
            const timeRange = data[day];
            if (timeRange === "Closed") {
                parsed[day] = { open: "", close: "", closed: true };
            } else {
                const [openTime, closeTime] = timeRange.split(" - ");
                parsed[day] = {
                    open: formatTimeTo24H(openTime),
                    close: formatTimeTo24H(closeTime),
                    closed: false
                };
            }
        }
        return parsed;
    };

    const formatTimeTo24H = (time) => {
        const [timePart, modifier] = time.split(" ");
        let [hours, minutes] = timePart.split(":");
        hours = parseInt(hours, 10);

        if (modifier === "PM" && hours !== 12) {
            hours += 12;
        }
        if (modifier === "AM" && hours === 12) {
            hours = 0;
        }

        return `${String(hours).padStart(2, "0")}:${minutes}`;
    };

    const formatTimeTo12H = (time) => {
        let [hours, minutes] = time.split(":");
        const modifier = parseInt(hours, 10) >= 12 ? "PM" : "AM";
        hours = (parseInt(hours, 10) % 12) || 12;
        return `${hours}:${minutes} ${modifier}`;
    };

    const handleInputChange = (e, day, timeType) => {
        setEditedDays({
            ...editedDays,
            [day]: {
                ...editedDays[day],
                [timeType]: e.target.value
            }
        });
    };

    const handleUpdateClick = async () => {
        const updatedDays = {};
        for (const day in editedDays) {
            const { open, close, closed } = editedDays[day];
            updatedDays[day] = closed ? "Closed" : `${formatTimeTo12H(open)} - ${formatTimeTo12H(close)}`;
        }

        try {
            await updateDays(updatedDays);
            setDays(updatedDays);
            setIsEditing(false);
        } catch (error) {
            console.error("Error updating days:", error);
        }
    };

    const handleClosedToggle = (day) => {
        setEditedDays({
            ...editedDays,
            [day]: {
                ...editedDays[day],
                closed: !editedDays[day].closed,
                open: "",
                close: ""
            }
        });
    };

    const handleCancelClick = () => {
        setEditedDays(parseTimeRanges(days));
        setIsEditing(false);
    };

    const handleEditClick = () => {
        setEditedDays(parseTimeRanges(days));
        setIsEditing(true);
    };

    const renderRow = (day, label) => {
        const { open, close, closed } = editedDays[day] || {};

        return (
            <tr key={day}>
                <td>{label}</td>
                <td>
                    {isEditing ? (
                        <div className={styles.inlineTimeInputs}>
                            {closed ? (
                                <span>Closed</span>
                            ) : (
                                <>
                                    <input
                                        type="time"
                                        value={open}
                                        onChange={(e) => handleInputChange(e, day, "open")}
                                    />{" "}
                                    -{" "}
                                    <input
                                        type="time"
                                        value={close}
                                        onChange={(e) => handleInputChange(e, day, "close")}
                                    />
                                </>
                            )}
                        </div>
                    ) : (
                        <div className={styles.inlineTimeInputs}>
                            {closed ? (
                                <span>Closed</span>
                            ) : (
                                <>
                                    <input
                                        type="time"
                                        value={open}
                                        readOnly={!isEditing}
                                    />{" "}
                                    -{" "}
                                    <input
                                        type="time"
                                        value={close}
                                        readOnly={!isEditing}
                                    />
                                </>
                            )}
                        </div>
                    )}
                </td>

                {isEditing && (
                    <td>
                        <ToggleButton
                            checked={!closed}
                            onChange={() => handleClosedToggle(day)}
                        />
                    </td>
                )}
            </tr>
        );
    };

    return (
        <div className={styles.openHours}>
            <h2>Opening Hours</h2>
            <table className={styles.openHoursTable}>
                <thead>
                    <tr>
                        <th>Day</th>
                        <th>Opening Hours</th>
                        {isEditing && <th>Open</th>}
                    </tr>
                </thead>
                <tbody>
                    {renderRow("monday", "Monday")}
                    {renderRow("tuesday", "Tuesday")}
                    {renderRow("wednesday", "Wednesday")}
                    {renderRow("thursday", "Thursday")}
                    {renderRow("friday", "Friday")}
                    {renderRow("saturday", "Saturday")}
                    {renderRow("sunday", "Sunday")}
                </tbody>
            </table>
            {isEditing ? (
                <>
                    <button className={styles.saveButton} onClick={handleUpdateClick}>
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

export default OpenHours;
