import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './DatePickerStyles.css';  // Custom CSS for styling

const DateRangePicker = ({ startDate, endDate, onApply }) => {
  const [start, setStart] = useState(startDate || null);
  const [end, setEnd] = useState(endDate || null);

  const handleApply = () => {
    onApply(start, end);  // Call the onApply function to pass selected range to parent component
  };

  return (
    <div className="date-picker-container">
      <DatePicker
        selected={start}
        onChange={(dates) => {
          const [selectedStart, selectedEnd] = dates;
          setStart(selectedStart);
          setEnd(selectedEnd);
        }}
        startDate={start}
        endDate={end}
        selectsRange
        inline
        dateFormat="yyyy-MM-dd"  // Ensure date is in 'yyyy-MM-dd' format
        showMonthYearDropdown
        monthsShown={1}
      />
      <div className="actions">
        <button onClick={() => { setStart(null); setEnd(null); }}>
          Reset
        </button>
        <button onClick={handleApply}>
          Apply
        </button>
      </div>
    </div>
  );
};

export default DateRangePicker;
