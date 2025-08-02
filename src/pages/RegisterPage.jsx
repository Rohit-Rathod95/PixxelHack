import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './RegisterPage.css';
import '../styles/glitch.css';

const eventSchedule = {
  'Day 1': [
    'Hackathon 2025',
    'Workshop: Web3 & AI',
    'Tech Talks'
  ],
  'Day 2': [
    'Startup Pitch Fest',
    'CTF Challenge',
    'Workshop: AR/VR',
    'Robotics Showcase'
  ],
  'Day 3': [
    'Tech Expo',
    'Robo Wars',
    'Cybersecurity CTF'
  ]
};

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    college: '',
    phone: '',
    day: '',
    event: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'day' ? { event: '' } : {}) // reset event when day changes
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedEvent = formData.event || 'TechSpark 2025';
    alert(`🎉 Registered for ${selectedEvent} successfully!`);
    console.log('Registration Data:', formData);
    setFormData({ name: '', email: '', college: '', phone: '', day: '', event: '' });
  };

  return (
    <motion.div
      className="register-page"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="register-heading glitch-text">Register for TechSpark 2025</h1>
      <form className="register-form" onSubmit={handleSubmit}>
        {['name', 'email', 'college', 'phone'].map((field) => (
          <motion.div
            key={field}
            className="input-group"
            whileFocus={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <input
              type={field === 'email' ? 'email' : 'text'}
              name={field}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={formData[field]}
              onChange={handleChange}
              required
            />
          </motion.div>
        ))}

        {/* Select Day */}
        <motion.div className="input-group">
          <select
            name="day"
            value={formData.day}
            onChange={handleChange}
            required
          >
            <option value="" disabled>Select Day</option>
            {Object.keys(eventSchedule).map((day) => (
              <option key={day} value={day}>{day}</option>
            ))}
          </select>
        </motion.div>

        {/* Select Event based on Day */}
        {formData.day && (
          <motion.div className="input-group">
            <select
              name="event"
              value={formData.event}
              onChange={handleChange}
              required
            >
              <option value="" disabled>Select Event</option>
              {eventSchedule[formData.day].map((event, idx) => (
                <option key={idx} value={event}>{event}</option>
              ))}
            </select>
          </motion.div>
        )}

        <motion.button
          whileHover={{
            scale: 1.05,
            boxShadow: '0 0 10px #00f5ff, 0 0 20px #00f5ff',
            textShadow: '0 0 5px #00f5ff'
          }}
          whileTap={{ scale: 0.95 }}
          className="register-button glitch-button"
          type="submit"
        >
          Submit
        </motion.button>
      </form>
    </motion.div>
  );
};

export default RegisterPage;
