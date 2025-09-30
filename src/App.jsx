import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import Player from './components/Player';
import FootballGround from './components/FootballGround';
import InteractiveGround from './components/InteractiveGround';
import Modal from './components/Modal';
import './styles.css';

const App = () => {
  console.log('🚀 APP STARTING - Interactive Football Academy');
  
  const [playerPosition, setPlayerPosition] = useState(null);
  const [activeModal, setActiveModal] = useState(null);
  const [showHelp, setShowHelp] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [nearbyPoints, setNearbyPoints] = useState([]);

  const handlePlayerPositionChange = (position) => {
    setPlayerPosition(position);
    
    // Check proximity to interactive points
    const nearby = interactiveAreas.filter(area => {
      const distance = new THREE.Vector3(...area.position).distanceTo(position);
      return distance < 5; // Show label when within 5 units
    });
    
    setNearbyPoints(nearby);
  };

  const handleInteraction = (checkpointData) => {
    console.log('🎯 App received interaction:', checkpointData.title);
    setActiveModal(checkpointData);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key.toLowerCase() === 'h') {
        setShowHelp(!showHelp);
        e.preventDefault();
      }
      if (e.key === 'Escape') {
        setShowHelp(false);
        setShowWelcome(false);
        setActiveModal(null);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [showHelp]);

  // Auto-hide welcome message
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  // Interactive area data
  const interactiveAreas = [
    {
      id: 'contact',
      title: 'Contact Us',
      shortDesc: 'Get in touch with our academy',
      color: '#ff6b35',
      position: [12, 0, 8],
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
      title: 'Our Location',
      shortDesc: 'Find our facilities and campus',
      color: '#4ecdc4',
      position: [-12, 0, 8],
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
      title: 'Achievements',
      shortDesc: 'Our awards and proud moments',
      color: '#ffd93d',
      position: [0, 0, 14],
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
      title: 'Our Players',
      shortDesc: 'Meet our talented young athletes',
      color: '#6c5ce7',
      position: [12, 0, -8],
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
      title: 'Coaching Staff',
      shortDesc: 'Expert guidance and mentorship',
      color: '#fd79a8',
      position: [-12, 0, -8],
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

  return (
    <>
      {/* 3D Scene */}
      <div className="scene-container">
        <Canvas shadows camera={{ position: [0, 12, 18], fov: 45 }}>
          <ambientLight intensity={0.6} />
          <directionalLight 
            position={[10, 15, 10]} 
            intensity={1.2} 
            castShadow 
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          <pointLight position={[0, 10, 0]} intensity={0.3} />
          
          <FootballGround />
          <Player onPositionChange={handlePlayerPositionChange} />
          <InteractiveGround 
            playerPosition={playerPosition} 
            onInteraction={handleInteraction}
          />
        </Canvas>
      </div>

      {/* Proximity-based Labels */}
      {nearbyPoints.length > 0 && (
        <div className="proximity-labels">
          {nearbyPoints.map((point) => {
            const distance = playerPosition ? 
              new THREE.Vector3(...point.position).distanceTo(playerPosition) : 5;
            const isVeryClose = distance < 2.5;
            
            return (
              <div 
                key={point.id}
                className={`proximity-label ${isVeryClose ? 'very-close' : ''}`}
                style={{ '--point-color': point.color }}
              >
                <div className="proximity-title">{point.title}</div>
                <div className="proximity-desc">{point.shortDesc}</div>
                {isVeryClose && (
                  <div className="proximity-hint">Click or walk closer to explore</div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Player Movement Instructions */}
      {playerPosition && nearbyPoints.length === 0 && (
        <div className="movement-hint">
          <div className="hint-content">
            <div className="hint-icon">🚶‍♂️</div>
            <div className="hint-text">Use WASD keys to explore the field</div>
          </div>
        </div>
      )}

      {/* Welcome Message */}
      {showWelcome && (
        <div className="welcome-message" onClick={() => setShowWelcome(false)}>
          <div className="welcome-content">
            <h1>⚽ Welcome to Meerut Youth Football Academy</h1>
            <p>Use <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> to move around and discover our interactive areas!</p>
            <div className="welcome-hint">
              Press <kbd>H</kbd> for help • Click to dismiss
            </div>
          </div>
        </div>
      )}

      {/* Help Toggle */}
      <button 
        className="help-toggle"
        onClick={() => setShowHelp(!showHelp)}
        title="Toggle Help (Press H)"
      >
        <span className="help-icon">?</span>
      </button>

      {/* Help Panel */}
      {showHelp && (
        <div className={`help-panel ${showHelp ? 'help-panel-show' : ''}`}>
          <div className="help-header">
            <h3>🎮 Controls & Guide</h3>
            <button onClick={() => setShowHelp(false)}>✕</button>
          </div>
          <div className="help-content">
            <div className="help-section">
              <h4>🚶‍♂️ Movement</h4>
              <p><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> - Move around the field</p>
            </div>
            <div className="help-section">
              <h4>🎯 Interactions</h4>
              <p>Walk near the colored circles to see information. Get very close or click to see full details.</p>
            </div>
          </div>
        </div>
      )}

      {/* Status */}
      <div className="status-indicator">
        <div className={`status-dot ${playerPosition ? 'active' : 'loading'}`}></div>
        <span>{playerPosition ? 'Exploring' : 'Loading...'}</span>
      </div>

      {/* Modal */}
      {activeModal && (
        <Modal
          isOpen={!!activeModal}
          onClose={closeModal}
          title={activeModal.content?.title || activeModal.title}
          content={activeModal.content?.details || []}
          color={activeModal.color}
        />
      )}
    </>
  );
};

export default App;