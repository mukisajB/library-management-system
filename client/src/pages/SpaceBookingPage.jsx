import { useState } from 'react';

function SpaceBookingPage() {
  const [formData, setFormData] = useState({
    space: '',
    date: '',
    startTime: '',
    endTime: '',
  });

  const [message, setMessage] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      formData.endTime <= formData.startTime
    ) {
      setMessage('End time must be later than start time.');
      return;
    }

    setMessage(
      `Your request for ${formData.space} on ${formData.date} has been recorded in this form.`
    );
  }

  return (
    <div className="auth-container">
      <h2>Book a Study Space</h2>

      <form className="auth-form" onSubmit={handleSubmit}>
        <label>Select Space</label>

        <select
          name="space"
          value={formData.space}
          onChange={handleChange}
          required
        >
          <option value="">Choose a space</option>
          <option value="Study Room">Study Room</option>
          <option value="Discussion Room">Discussion Room</option>
          <option value="Computer Lab">Computer Lab</option>
        </select>

        <label>Date</label>

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <label>Start Time</label>

        <input
          type="time"
          name="startTime"
          value={formData.startTime}
          onChange={handleChange}
          required
        />

        <label>End Time</label>

        <input
          type="time"
          name="endTime"
          value={formData.endTime}
          onChange={handleChange}
          required
        />

        <button type="submit">Submit Booking Request</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default SpaceBookingPage;