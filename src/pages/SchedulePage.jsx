import React from 'react';
import InfiniteMarquee from '../components/InfinteMarquee';
import './SchedulePage.css';
import '../styles/glitch.css'

const timelineEvents = [
  // Day 1
  { day: 'Day 1', time: '10:00 AM', title: 'Opening Ceremony', description: 'Kick-off with welcome speech and overview of TechSpark 2025.' },
  { day: 'Day 1', time: '11:00 AM', title: 'Hackathon Begins', description: 'Participants begin coding their way to innovation.' },
  { day: 'Day 1', time: '2:00 PM', title: 'Workshop: Web3 & AI', description: 'Hands-on session with industry experts.' },
  { day: 'Day 1', time: '6:00 PM', title: 'Tech Talks', description: 'Inspiring talks from leading innovators.' },
  { day: 'Day 1', time: '8:00 PM', title: 'Day 1 Wrap-up', description: 'Event highlights and announcements.' },

  // Day 2
  { day: 'Day 2', time: '9:00 AM', title: 'Startup Pitch Fest', description: 'Startups present ideas to investors and judges.' },
  { day: 'Day 2', time: '11:00 AM', title: 'CTF Challenge', description: 'Cybersecurity-based capture the flag contest.' },
  { day: 'Day 2', time: '2:00 PM', title: 'Workshop: AR/VR', description: 'Learn immersive tech with practical demonstrations.' },
  { day: 'Day 2', time: '4:00 PM', title: 'Robotics Showcase', description: 'Live demonstrations of AI-powered bots.' },
  { day: 'Day 2', time: '8:00 PM', title: 'Day 2 Wrap-up', description: 'Recap of the day’s excitement.' },

  // Day 3
  { day: 'Day 3', time: '10:00 AM', title: 'Tech Expo', description: 'Booths from colleges, startups, and sponsors.' },
  { day: 'Day 3', time: '12:00 PM', title: 'Final Hackathon Presentations', description: 'Teams showcase their final builds.' },
  { day: 'Day 3', time: '3:00 PM', title: 'Closing Ceremony', description: 'Prize distribution and closing remarks.' },
  { day: 'Day 3', time: '4:00 PM', title: 'Networking & Photos', description: 'Capture moments and connect with peers.' },
];

const SchedulePage = () => {
  const groupedByDay = timelineEvents.reduce((acc, event) => {
    acc[event.day] = acc[event.day] || [];
    acc[event.day].push(event);
    return acc;
  }, {});

  return (
    <div className="schedule-page">
      <h1 className="schedule-title glitch-hover" data-text="TechSpark 2025 Schedule">
  TechSpark 2025 Schedule
</h1>


      {Object.entries(groupedByDay).map(([day, events]) => (
        <div key={day} className="schedule-day">
          <h2 className="day-heading">{day}</h2>
          <ul className="event-list">
            {events.map((event, index) => (
              <li key={index} className="event-item">
                <div className="event-time">{event.time}</div>
                <div className="event-details">
                  <h3 className="event-title">{event.title}</h3>
                  <p className="event-description">{event.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <h2 className="featured-heading glitch-hover" data-text="✨ Featured Events ✨">✨ Featured Events ✨</h2>

      <InfiniteMarquee />
    </div>
  );
};

export default SchedulePage;
