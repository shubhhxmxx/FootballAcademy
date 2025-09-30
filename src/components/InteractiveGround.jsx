import React from 'react';
import InteractivePoint from './InteractivePoint';

const InteractiveGround = ({ playerPosition, onInteraction }) => {
  console.log('🏟️ InteractiveGround rendering with playerPosition:', playerPosition ? 'YES' : 'NO');

  // Define checkpoints as highlighted areas on the field
  const checkpoints = [
    {
      id: 'contact',
      position: [12, 0, 8], // Right side of field
      title: 'Contact Us',
      description: 'Get in touch with our academy team',
      color: '#ff6b35',
      content: {
        title: '📞 Contact Information',
        details: [
          '📧 Email: contact@footballacademy.com',
          '📞 Phone: +1 (555) 123-4567',
          '📍 Address: 123 Football St, Sports City, SC 12345',
          '🕒 Office Hours: Monday-Friday 9AM-6PM',
          '💬 Live Chat Available 24/7'
        ]
      }
    },
    {
      id: 'location',
      position: [-12, 0, 8], // Left side of field
      title: 'Our Location',
      description: 'Find our facilities and campus',
      color: '#4ecdc4',
      content: {
        title: '🏟️ Academy Location & Facilities',
        details: [
          '🏟️ Main Campus: Premier Sports Complex Arena',
          '⚽ 5 Full-Size Training Fields (FIFA Standard)',
          '🏢 Indoor Gymnasium & Fitness Center',
          '🚗 Free Parking Available (200+ spaces)',
          '🚌 Public Transport: Metro Line 3, Bus Routes 15, 22, 31'
        ]
      }
    },
    {
      id: 'achievements',
      position: [0, 0, 14], // Top center
      title: 'Achievements',
      description: 'Our awards and proud moments',
      color: '#ffd93d',
      content: {
        title: '🏆 Our Achievements & Awards',
        details: [
          '🥇 National Youth Championship 2023',
          '🏆 Regional Cup Winners 2022 & 2021',
          '⭐ Best Youth Academy Award 2021',
          '🌟 100+ Professional Players Graduated',
          '📈 95% Student Success Rate'
        ]
      }
    },
    {
      id: 'players',
      position: [12, 0, -8], // Bottom right
      title: 'Our Players',
      description: 'Meet our talented young athletes',
      color: '#6c5ce7',
      content: {
        title: '⚽ Player Profiles & Programs',
        details: [
          '👤 120 Active Players Currently Enrolled',
          '👦 Youth Program: Ages 6-12 (40 players)',
          '🧒 Junior Program: Ages 13-15 (45 players)',
          '👨‍🦱 Senior Program: Ages 16-18 (35 players)',
          '🌍 International Players from 8 Countries'
        ]
      }
    },
    {
      id: 'coaches',
      position: [-12, 0, -8], // Bottom left
      title: 'Coaching Staff',
      description: 'Expert guidance and mentorship',
      color: '#fd79a8',
      content: {
        title: '👨‍🏫 Our Coaching Staff',
        details: [
          '🎖️ 15 Professional Coaches on Staff',
          '🏅 UEFA A & B License Certified',
          '🌟 FIFA Coaching Badges',
          '📖 Specialized Training Programs',
          '🎯 Individual Player Development Plans'
        ]
      }
    }
  ];

  const handleInteraction = (pointData) => {
    console.log('🎯 Ground interaction triggered:', pointData.title, pointData.type);
    
    const checkpoint = checkpoints.find(cp => cp.title === pointData.title);
    if (checkpoint && onInteraction) {
      console.log('📋 Sending interaction data to App:', checkpoint.title);
      onInteraction(checkpoint);
    }
  };

  console.log('🎯 Rendering', checkpoints.length, 'highlighted areas');

  return (
    <>
      {checkpoints.map((checkpoint, index) => {
        console.log(`🔵 Creating highlighted area ${index + 1}:`, checkpoint.title, 'at', checkpoint.position);
        return (
          <InteractivePoint
            key={checkpoint.id}
            position={checkpoint.position}
            title={checkpoint.title}
            description={checkpoint.description}
            color={checkpoint.color}
            onInteract={handleInteraction}
            playerPosition={playerPosition}
            interactionDistance={3}
          />
        );
      })}
    </>
  );
};

export default InteractiveGround;