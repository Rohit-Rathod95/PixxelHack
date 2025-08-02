import React from 'react';
import './InfiniteMarquee.css';

import HackathonImg from './images/Hackathon2025.png';
import RoboWarsImg from './images/RoboWars.png';
import TechExpoImg from './images/TechExpo.png';
import StartupImg from './images/StartupPitchFest.png';
import CTFImg from './images/CyberSecurity-CTF.png';

const featuredEvents = [
  {
    title: 'Hackathon 2025',
    time: 'Aug 16, 10:00 AM',
    image: HackathonImg,
    desc: 'Code your way to innovation!',
  },
  {
    title: 'Robo Wars',
    time: 'Aug 16, 1:00 PM',
    image: RoboWarsImg,
    desc: 'Battle of the bots begins.',
  },
  {
    title: 'Tech Expo',
    time: 'Aug 17, 11:00 AM',
    image: TechExpoImg,
    desc: 'Showcase of emerging technologies.',
  },
  {
    title: 'Startup Pitch Fest',
    time: 'Aug 18, 9:00 AM',
    image: StartupImg,
    desc: 'Founders pitch their ideas to win funding.',
  },
  {
    title: 'Cybersecurity CTF',
    time: 'Aug 18, 11:00 AM',
    image: CTFImg,
    desc: 'Solve cyber puzzles & win exciting prizes!',
  },
];

const InfiniteMarquee = () => {
  return (
    <div className="marquee-wrapper">
      <div className="marquee-track">
        {[...featuredEvents, ...featuredEvents].map((event, index) => (
          <div className="event-card" key={index}>
            <div
              className="event-image"
              style={{ backgroundImage: `url(${event.image})` }}
            ></div>
            <div className="event-info">
              <h3>{event.title}</h3>
              <p>{event.time}</p>
              <p>{event.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfiniteMarquee;
