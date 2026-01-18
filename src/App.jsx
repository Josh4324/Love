import React, { useState, useEffect, useRef } from 'react';

// Music Player Component
const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [volume, setVolume] = useState(0.5);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);
  const audioRef = useRef(null);

  // Romantic royalty-free music tracks
  const tracks = [
    {
      name: 'All of Me',
      artist: 'John Legend',
      url: 'https://res.cloudinary.com/djypf0zzf/video/upload/v1768691244/m1_ek4pxf.mp3'
    },
  ];

  const startExperience = () => {
    setShowOverlay(false);
    setHasInteracted(true);
    if (audioRef.current) {
      audioRef.current.play().catch(() => { });
    }
  };

  // Try autoplay on mount
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setHasInteracted(true);
        setShowOverlay(false);
      }).catch(() => {
        // Autoplay blocked, show overlay
        setShowOverlay(true);
      });
    }
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTrackEnd = () => {
    const nextTrack = (currentTrack + 1) % tracks.length;
    setCurrentTrack(nextTrack);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play();
      }
    }, 100);
  };

  const selectTrack = (index) => {
    setCurrentTrack(index);
    setIsPlaying(true);
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play();
      }
    }, 100);
  };

  const nextTrack = () => {
    const next = (currentTrack + 1) % tracks.length;
    setCurrentTrack(next);
    if (isPlaying) {
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.play();
        }
      }, 100);
    }
  };

  const prevTrack = () => {
    const prev = (currentTrack - 1 + tracks.length) % tracks.length;
    setCurrentTrack(prev);
    if (isPlaying) {
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.play();
        }
      }, 100);
    }
  };

  return (
    <div className="music-player">
      <audio
        ref={audioRef}
        src={tracks[currentTrack].url}
        onEnded={handleTrackEnd}
        loop={false}
      />

      {/* Welcome Overlay */}
      {showOverlay && (
        <div className="welcome-overlay" onClick={startExperience}>
          <div className="welcome-content">
            <div className="welcome-hearts">💕</div>
            <h2 className="welcome-title">A Message of Love</h2>
            <p className="welcome-subtitle">For someone very special</p>
            <button className="welcome-btn">
              <span className="btn-icon">🎵</span>
              <span>Click to Enter</span>
            </button>
            <p className="welcome-hint">Best experienced with sound</p>
          </div>
        </div>
      )}

      <div className="player-main">
        <button className="play-btn" onClick={togglePlay}>
          {isPlaying ? '⏸️' : '▶️'}
        </button>

        <div className="track-info">
          <div className="track-name">{tracks[currentTrack].name}</div>
          <div className="track-artist">{tracks[currentTrack].artist}</div>
          {isPlaying && <div className="now-playing-indicator">
            <span></span><span></span><span></span><span></span>
          </div>}
        </div>

        <div className="player-controls">
          <button className="control-btn" onClick={prevTrack}>⏮️</button>
          <button className="control-btn" onClick={nextTrack}>⏭️</button>
          <button
            className={`control-btn playlist-btn ${showPlaylist ? 'active' : ''}`}
            onClick={() => setShowPlaylist(!showPlaylist)}
          >
            🎵
          </button>
        </div>

        <div className="volume-control">
          <span className="volume-icon">{volume === 0 ? '🔇' : volume < 0.5 ? '🔉' : '🔊'}</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="volume-slider"
          />
        </div>
      </div>

      {showPlaylist && (
        <div className="playlist">
          <div className="playlist-header">💕 Love Playlist</div>
          {tracks.map((track, index) => (
            <div
              key={index}
              className={`playlist-item ${currentTrack === index ? 'active' : ''}`}
              onClick={() => selectTrack(index)}
            >
              <span className="playlist-icon">{currentTrack === index && isPlaying ? '🎶' : '♪'}</span>
              <div className="playlist-track-info">
                <span className="playlist-track-name">{track.name}</span>
                <span className="playlist-track-artist">{track.artist}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Floating Hearts Animation Component
const FloatingHearts = () => {
  const hearts = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 4,
    size: 10 + Math.random() * 20,
  }));

  return (
    <div className="floating-hearts">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="heart"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            fontSize: `${heart.size}px`,
          }}
        >
          💕
        </div>
      ))}
    </div>
  );
};

// Sparkle Effect Component
const Sparkles = () => {
  const sparkles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 3,
    size: 4 + Math.random() * 8,
  }));

  return (
    <div className="sparkles">
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="sparkle"
          style={{
            left: `${sparkle.left}%`,
            top: `${sparkle.top}%`,
            animationDelay: `${sparkle.delay}s`,
            width: `${sparkle.size}px`,
            height: `${sparkle.size}px`,
          }}
        />
      ))}
    </div>
  );
};

// Photo Gallery Component
const PhotoGallery = () => {
  const photos = [
    { id: 1, src: 'https://res.cloudinary.com/djypf0zzf/image/upload/v1768693031/img1_o7tuo6.jpg?w=400&h=500&fit=crop', caption: 'Our adventures together' },
    { id: 2, src: 'https://res.cloudinary.com/djypf0zzf/image/upload/v1768693033/img4_zfpc6x.jpg?w=400&h=500&fit=crop', caption: 'Every moment with you is magical' },
    { id: 3, src: 'https://res.cloudinary.com/djypf0zzf/image/upload/v1768693033/img2_xncwow.jpg?w=400&h=500&fit=crop', caption: 'Forever starts with you' },
    { id: 4, src: 'https://res.cloudinary.com/djypf0zzf/image/upload/v1768695018/img7_spqcmt.jpg?w=400&h=500&fit=crop', caption: 'My favorite person in the world' },
    { id: 5, src: 'https://res.cloudinary.com/djypf0zzf/image/upload/v1768693033/img3_xrnuqd.jpg?w=400&h=500&fit=crop', caption: 'You make me complete' },
    { id: 6, src: 'https://res.cloudinary.com/djypf0zzf/image/upload/v1768693850/img6_mkh865.jpg?w=400&h=500&fit=crop', caption: 'Together is my favorite place' },
  ];

  return (
    <div className="gallery">
      {photos.map((photo, index) => (
        <div
          key={photo.id}
          className="gallery-item"
          style={{ animationDelay: `${index * 0.15}s` }}
        >
          <div className="photo-frame">
            <img src={photo.src} alt={photo.caption} />
            <div className="photo-overlay">
              <p>{photo.caption}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Love Letter Component
const LoveLetter = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="letter-container">
      <div
        className={`envelope ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="envelope-flap"></div>
        <div className="envelope-body">
          <span className="envelope-text">💌 Click to open</span>
        </div>
        <div className={`letter ${isOpen ? 'visible' : ''}`}>
          <div className="letter-content">
            <p className="letter-greeting">My Dearest Love,</p>
            <p>From the moment I met you, my life became a beautiful adventure. Your smile lights up my darkest days, and your laugh is the sweetest melody I've ever heard.</p>
            <p>Every second with you feels like a precious gift. You're not just my partner – you're my best friend, my confidant, and the love of my life.</p>
            <p>I promise to love you today, tomorrow, and for all the tomorrows to come. You are my forever. 💕</p>
            <p className="letter-signature">Forever Yours,<br />Your Love</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Timeline Component
const Timeline = () => {
  const milestones = [
    { date: 'The Day We Met', icon: '✨', description: 'The universe brought us together' },
    { date: 'First Date', icon: '🌹', description: 'Butterflies and endless conversations' },
    { date: 'First "I Love You"', icon: '💝', description: 'Three words that changed everything' },
    { date: 'Today & Forever', icon: '💍', description: 'Every day is a new chapter of our love story' },
  ];

  return (
    <div className="timeline">
      {milestones.map((milestone, index) => (
        <div
          key={index}
          className="timeline-item"
          style={{ animationDelay: `${index * 0.2}s` }}
        >
          <div className="timeline-icon">{milestone.icon}</div>
          <div className="timeline-content">
            <h3>{milestone.date}</h3>
            <p>{milestone.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

// Reasons I Love You Component
const ReasonsSection = () => {
  const reasons = [
    { emoji: '😊', text: 'Your beautiful smile that melts my heart' },
    { emoji: '🤗', text: 'How you always know how to make me feel better' },
    { emoji: '😂', text: 'Your contagious laughter that fills the room' },
    { emoji: '💪', text: 'Your strength and determination inspire me' },
    { emoji: '🥰', text: 'The way you look at me with so much love' },
    { emoji: '🌟', text: 'You bring out the best version of me' },
    { emoji: '🏠', text: 'Being with you feels like home' },
    { emoji: '💫', text: 'Every moment with you is an adventure' },
    { emoji: '🎵', text: 'How we can talk for hours about anything' },
    { emoji: '❤️', text: 'Simply because you are YOU' },
  ];

  return (
    <div className="reasons-grid">
      {reasons.map((reason, index) => (
        <div
          key={index}
          className="reason-card"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <span className="reason-emoji">{reason.emoji}</span>
          <p>{reason.text}</p>
        </div>
      ))}
    </div>
  );
};

// Pulsing Heart Component
const PulsingHeart = () => (
  <div className="pulsing-heart-container">
    <div className="pulsing-heart">❤️</div>
    <div className="heart-glow"></div>
  </div>
);

// Main App Component
export default function LoveWebsite() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="love-website">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Quicksand:wght@300;400;500;600&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .love-website {
          font-family: 'Quicksand', sans-serif;
          background: linear-gradient(135deg, #1a0a14 0%, #2d1123 25%, #1a0a14 50%, #2d1123 75%, #1a0a14 100%);
          background-size: 400% 400%;
          animation: gradientShift 15s ease infinite;
          color: #fff;
          min-height: 100vh;
          overflow-x: hidden;
          position: relative;
        }

        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        /* Music Player */
        .music-player {
          position: fixed;
          bottom: 20px;
          right: 20px;
          z-index: 1000;
          font-family: 'Quicksand', sans-serif;
        }

        /* Welcome Overlay */
        .welcome-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(26,10,20,0.98) 0%, rgba(45,17,35,0.98) 50%, rgba(26,10,20,0.98) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10000;
          cursor: pointer;
          animation: overlayFadeIn 0.5s ease;
        }

        @keyframes overlayFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .welcome-content {
          text-align: center;
          padding: 3rem;
          animation: welcomePulse 2s ease-in-out infinite;
        }

        @keyframes welcomePulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }

        .welcome-hearts {
          font-size: 5rem;
          margin-bottom: 1.5rem;
          animation: heartFloat 3s ease-in-out infinite;
        }

        @keyframes heartFloat {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-15px) scale(1.1); }
        }

        .welcome-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2.5rem, 8vw, 4.5rem);
          font-style: italic;
          color: #fff;
          margin-bottom: 0.5rem;
          background: linear-gradient(135deg, #fff 0%, #ffb6c1 50%, #ff6b9d 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .welcome-subtitle {
          font-size: 1.2rem;
          color: #ffb6c1;
          margin-bottom: 2.5rem;
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        .welcome-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: linear-gradient(135deg, #ff6b9d 0%, #ff8fab 100%);
          color: #fff;
          border: none;
          padding: 1rem 2.5rem;
          font-size: 1.1rem;
          font-family: 'Quicksand', sans-serif;
          font-weight: 600;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 10px 40px rgba(255,107,157,0.4);
          animation: btnGlow 2s ease-in-out infinite;
        }

        @keyframes btnGlow {
          0%, 100% { box-shadow: 0 10px 40px rgba(255,107,157,0.4); }
          50% { box-shadow: 0 15px 60px rgba(255,107,157,0.6); }
        }

        .welcome-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 15px 50px rgba(255,107,157,0.5);
        }

        .btn-icon {
          font-size: 1.3rem;
        }

        .welcome-hint {
          margin-top: 2rem;
          color: rgba(255,182,193,0.6);
          font-size: 0.9rem;
        }

        .player-main {
          display: flex;
          align-items: center;
          gap: 12px;
          background: linear-gradient(135deg, rgba(45,17,35,0.95) 0%, rgba(26,10,20,0.98) 100%);
          backdrop-filter: blur(20px);
          padding: 12px 18px;
          border-radius: 50px;
          border: 1px solid rgba(255,107,157,0.3);
          box-shadow: 0 10px 40px rgba(255,107,157,0.2), inset 0 1px 0 rgba(255,255,255,0.1);
        }

        .play-btn {
          width: 45px;
          height: 45px;
          border-radius: 50%;
          border: none;
          background: linear-gradient(135deg, #ff6b9d 0%, #ff8fab 100%);
          cursor: pointer;
          font-size: 1.2rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(255,107,157,0.4);
        }

        .play-btn:hover {
          transform: scale(1.1);
          box-shadow: 0 6px 25px rgba(255,107,157,0.5);
        }

        .track-info {
          min-width: 120px;
          position: relative;
        }

        .track-name {
          color: #fff;
          font-size: 0.9rem;
          font-weight: 600;
          white-space: nowrap;
        }

        .track-artist {
          color: #ffb6c1;
          font-size: 0.75rem;
          opacity: 0.8;
        }

        .now-playing-indicator {
          display: flex;
          gap: 3px;
          position: absolute;
          right: -30px;
          top: 50%;
          transform: translateY(-50%);
        }

        .now-playing-indicator span {
          width: 3px;
          height: 15px;
          background: linear-gradient(to top, #ff6b9d, #ffb6c1);
          border-radius: 3px;
          animation: soundWave 0.5s ease-in-out infinite alternate;
        }

        .now-playing-indicator span:nth-child(1) { animation-delay: 0s; height: 8px; }
        .now-playing-indicator span:nth-child(2) { animation-delay: 0.1s; height: 15px; }
        .now-playing-indicator span:nth-child(3) { animation-delay: 0.2s; height: 10px; }
        .now-playing-indicator span:nth-child(4) { animation-delay: 0.3s; height: 12px; }

        @keyframes soundWave {
          0% { transform: scaleY(0.5); }
          100% { transform: scaleY(1); }
        }

        .player-controls {
          display: flex;
          gap: 5px;
        }

        .control-btn {
          width: 35px;
          height: 35px;
          border-radius: 50%;
          border: none;
          background: rgba(255,107,157,0.2);
          cursor: pointer;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .control-btn:hover {
          background: rgba(255,107,157,0.4);
          transform: scale(1.1);
        }

        .control-btn.active {
          background: rgba(255,107,157,0.5);
        }

        .volume-control {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .volume-icon {
          font-size: 1rem;
        }

        .volume-slider {
          width: 70px;
          height: 4px;
          -webkit-appearance: none;
          appearance: none;
          background: rgba(255,182,193,0.3);
          border-radius: 2px;
          cursor: pointer;
        }

        .volume-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ff6b9d, #ffb6c1);
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(255,107,157,0.4);
          transition: transform 0.2s ease;
        }

        .volume-slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
        }

        .volume-slider::-moz-range-thumb {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ff6b9d, #ffb6c1);
          cursor: pointer;
          border: none;
        }

        .playlist {
          position: absolute;
          bottom: 70px;
          right: 0;
          background: linear-gradient(135deg, rgba(45,17,35,0.98) 0%, rgba(26,10,20,0.99) 100%);
          backdrop-filter: blur(20px);
          border-radius: 20px;
          border: 1px solid rgba(255,107,157,0.3);
          box-shadow: 0 15px 50px rgba(255,107,157,0.25);
          overflow: hidden;
          min-width: 250px;
          animation: slideUp 0.3s ease;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .playlist-header {
          padding: 15px 20px;
          background: linear-gradient(135deg, rgba(255,107,157,0.2) 0%, rgba(255,182,193,0.1) 100%);
          color: #fff;
          font-weight: 600;
          font-size: 1rem;
          border-bottom: 1px solid rgba(255,107,157,0.2);
        }

        .playlist-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 20px;
          cursor: pointer;
          transition: all 0.3s ease;
          border-bottom: 1px solid rgba(255,107,157,0.1);
        }

        .playlist-item:last-child {
          border-bottom: none;
        }

        .playlist-item:hover {
          background: rgba(255,107,157,0.15);
        }

        .playlist-item.active {
          background: linear-gradient(90deg, rgba(255,107,157,0.3) 0%, transparent 100%);
        }

        .playlist-icon {
          font-size: 1.2rem;
        }

        .playlist-track-info {
          display: flex;
          flex-direction: column;
        }

        .playlist-track-name {
          color: #fff;
          font-size: 0.9rem;
          font-weight: 500;
        }

        .playlist-track-artist {
          color: #ffb6c1;
          font-size: 0.75rem;
          opacity: 0.7;
        }

        /* Floating Hearts */
        .floating-hearts {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
          overflow: hidden;
        }

        .heart {
          position: absolute;
          bottom: -50px;
          animation: floatUp linear infinite;
          opacity: 0.6;
          filter: blur(0.5px);
        }

        @keyframes floatUp {
          0% {
            transform: translateY(0) rotate(0deg) scale(1);
            opacity: 0.6;
          }
          50% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(-100vh) rotate(360deg) scale(0.5);
            opacity: 0;
          }
        }

        /* Sparkles */
        .sparkles {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 2;
        }

        .sparkle {
          position: absolute;
          background: radial-gradient(circle, rgba(255,182,193,0.8) 0%, transparent 70%);
          border-radius: 50%;
          animation: sparkle 2s ease-in-out infinite;
        }

        @keyframes sparkle {
          0%, 100% { transform: scale(0); opacity: 0; }
          50% { transform: scale(1); opacity: 1; }
        }

        /* Navigation */
        .nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          padding: 1.5rem 2rem;
          display: flex;
          justify-content: center;
          gap: 2rem;
          z-index: 100;
          background: linear-gradient(to bottom, rgba(26,10,20,0.95) 0%, transparent 100%);
          backdrop-filter: blur(10px);
        }

        .nav-link {
          color: #ffb6c1;
          text-decoration: none;
          font-size: 0.9rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          transition: all 0.3s ease;
          position: relative;
          padding: 0.5rem 0;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #ff6b9d, #ffb6c1);
          transition: width 0.3s ease;
        }

        .nav-link:hover::after,
        .nav-link.active::after {
          width: 100%;
        }

        .nav-link:hover {
          color: #fff;
          text-shadow: 0 0 20px rgba(255,182,193,0.5);
        }

        /* Hero Section */
        .hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 2rem;
          position: relative;
          z-index: 10;
        }

        .hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(3rem, 10vw, 8rem);
          font-weight: 600;
          font-style: italic;
          background: linear-gradient(135deg, #fff 0%, #ffb6c1 50%, #ff6b9d 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-shadow: none;
          animation: titleGlow 3s ease-in-out infinite;
          margin-bottom: 1rem;
        }

        @keyframes titleGlow {
          0%, 100% { filter: drop-shadow(0 0 20px rgba(255,107,157,0.3)); }
          50% { filter: drop-shadow(0 0 40px rgba(255,107,157,0.6)); }
        }

        .hero-subtitle {
          font-size: clamp(1rem, 3vw, 1.5rem);
          color: #ffb6c1;
          letter-spacing: 4px;
          text-transform: uppercase;
          margin-bottom: 2rem;
          animation: fadeInUp 1s ease 0.5s backwards;
        }

        .hero-names {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.5rem, 5vw, 3rem);
          color: #fff;
          margin: 1rem 0;
          animation: fadeInUp 1s ease 0.8s backwards;
        }

        .hero-names .ampersand {
          color: #ff6b9d;
          font-style: italic;
          margin: 0 1rem;
          display: inline-block;
          animation: heartBeat 1.5s ease-in-out infinite;
        }

        @keyframes heartBeat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.2); }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .scroll-indicator {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          animation: bounce 2s infinite;
        }

        .scroll-indicator span {
          display: block;
          width: 2px;
          height: 40px;
          background: linear-gradient(to bottom, #ff6b9d, transparent);
          margin: 0 auto 0.5rem;
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateX(-50%) translateY(0); }
          40% { transform: translateX(-50%) translateY(-10px); }
          60% { transform: translateX(-50%) translateY(-5px); }
        }

        /* Section Styling */
        section {
          padding: 6rem 2rem;
          position: relative;
          z-index: 10;
        }

        .section-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(2rem, 6vw, 4rem);
          text-align: center;
          margin-bottom: 3rem;
          color: #fff;
          position: relative;
        }

        .section-title::after {
          content: '♥';
          display: block;
          font-size: 1.5rem;
          color: #ff6b9d;
          margin-top: 1rem;
          animation: heartBeat 1.5s ease-in-out infinite;
        }

        /* Pulsing Heart */
        .pulsing-heart-container {
          display: flex;
          justify-content: center;
          align-items: center;
          margin: 3rem 0;
          position: relative;
        }

        .pulsing-heart {
          font-size: 5rem;
          animation: pulseHeart 1s ease-in-out infinite;
          position: relative;
          z-index: 2;
        }

        .heart-glow {
          position: absolute;
          width: 100px;
          height: 100px;
          background: radial-gradient(circle, rgba(255,107,157,0.4) 0%, transparent 70%);
          border-radius: 50%;
          animation: pulseGlow 1s ease-in-out infinite;
        }

        @keyframes pulseHeart {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); }
        }

        @keyframes pulseGlow {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.5); opacity: 0.8; }
        }

        /* Photo Gallery */
        .gallery {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .gallery-item {
          animation: fadeInUp 0.8s ease backwards;
        }

        .photo-frame {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(255,107,157,0.2);
          transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
          background: linear-gradient(135deg, #2d1123 0%, #1a0a14 100%);
          padding: 10px;
        }

        .photo-frame::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 20px;
          padding: 2px;
          background: linear-gradient(135deg, #ff6b9d, #ffb6c1, #ff6b9d);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0.5;
          transition: opacity 0.3s ease;
        }

        .photo-frame:hover::before {
          opacity: 1;
        }

        .photo-frame:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 0 30px 80px rgba(255,107,157,0.3);
        }

        .photo-frame img {
          width: 100%;
          height: 350px;
          object-fit: cover;
          border-radius: 15px;
          transition: transform 0.5s ease;
        }

        .photo-frame:hover img {
          transform: scale(1.05);
        }

        .photo-overlay {
          position: absolute;
          bottom: 10px;
          left: 10px;
          right: 10px;
          padding: 1.5rem;
          background: linear-gradient(to top, rgba(26,10,20,0.95) 0%, transparent 100%);
          border-radius: 0 0 15px 15px;
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.3s ease;
        }

        .photo-frame:hover .photo-overlay {
          opacity: 1;
          transform: translateY(0);
        }

        .photo-overlay p {
          color: #ffb6c1;
          font-style: italic;
          text-align: center;
        }

        /* Love Letter */
        .letter-container {
          display: flex;
          justify-content: center;
          padding: 3rem 1rem;
        }

        .envelope {
          width: 100%;
          max-width: 400px;
          height: 250px;
          background: linear-gradient(135deg, #ff6b9d 0%, #ff8fab 100%);
          border-radius: 10px;
          position: relative;
          cursor: pointer;
          box-shadow: 0 20px 60px rgba(255,107,157,0.3);
          transition: transform 0.3s ease;
        }

        .envelope:hover {
          transform: scale(1.02);
        }

        .envelope-flap {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 0;
          border-left: 200px solid transparent;
          border-right: 200px solid transparent;
          border-top: 100px solid #ff8fab;
          transform-origin: top;
          transition: transform 0.5s ease;
          z-index: 3;
        }

        .envelope.open .envelope-flap {
          transform: rotateX(180deg);
        }

        .envelope-body {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 150px;
          background: #ff6b9d;
          border-radius: 0 0 10px 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .envelope-text {
          color: #fff;
          font-size: 1.2rem;
          opacity: 0.8;
        }

        .envelope.open .envelope-text {
          display: none;
        }

        .letter {
          position: absolute;
          top: 20px;
          left: 20px;
          right: 20px;
          height: 300px;
          background: #fff8f8;
          border-radius: 5px;
          padding: 2rem;
          transform: translateY(100px);
          opacity: 0;
          transition: all 0.5s ease 0.3s;
          overflow-y: auto;
          z-index: 2;
        }

        .letter.visible {
          transform: translateY(-150px);
          opacity: 1;
        }

        .letter-content {
          color: #2d1123;
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem;
          line-height: 1.8;
        }

        .letter-content p {
          margin-bottom: 1rem;
        }

        .letter-greeting {
          font-size: 1.4rem;
          font-style: italic;
          color: #ff6b9d;
          margin-bottom: 1.5rem !important;
        }

        .letter-signature {
          text-align: right;
          font-style: italic;
          color: #ff6b9d;
          margin-top: 1.5rem !important;
        }

        /* Timeline */
        .timeline {
          max-width: 600px;
          margin: 0 auto;
          position: relative;
          padding-left: 50px;
        }

        .timeline::before {
          content: '';
          position: absolute;
          left: 20px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(to bottom, #ff6b9d, #ffb6c1, #ff6b9d);
        }

        .timeline-item {
          position: relative;
          padding: 1.5rem 0 1.5rem 2rem;
          animation: fadeInUp 0.8s ease backwards;
        }

        .timeline-icon {
          position: absolute;
          left: -42px;
          top: 1.5rem;
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #2d1123 0%, #1a0a14 100%);
          border: 2px solid #ff6b9d;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          box-shadow: 0 0 20px rgba(255,107,157,0.3);
        }

        .timeline-content {
          background: linear-gradient(135deg, rgba(255,107,157,0.1) 0%, rgba(255,182,193,0.05) 100%);
          padding: 1.5rem;
          border-radius: 15px;
          border: 1px solid rgba(255,107,157,0.2);
          backdrop-filter: blur(10px);
        }

        .timeline-content h3 {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.3rem;
          color: #ffb6c1;
          margin-bottom: 0.5rem;
        }

        .timeline-content p {
          color: rgba(255,255,255,0.8);
          font-size: 0.95rem;
        }

        /* Reasons Section */
        .reasons-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          max-width: 1000px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .reason-card {
          background: linear-gradient(135deg, rgba(255,107,157,0.15) 0%, rgba(255,182,193,0.05) 100%);
          padding: 1.5rem;
          border-radius: 20px;
          border: 1px solid rgba(255,107,157,0.2);
          text-align: center;
          transition: all 0.3s ease;
          animation: fadeInUp 0.6s ease backwards;
        }

        .reason-card:hover {
          transform: translateY(-5px);
          border-color: rgba(255,107,157,0.5);
          box-shadow: 0 20px 40px rgba(255,107,157,0.2);
        }

        .reason-emoji {
          font-size: 2.5rem;
          display: block;
          margin-bottom: 1rem;
        }

        .reason-card p {
          color: rgba(255,255,255,0.9);
          font-size: 0.95rem;
          line-height: 1.6;
        }

        /* Footer */
        .footer {
          text-align: center;
          padding: 4rem 2rem;
          background: linear-gradient(to top, rgba(26,10,20,0.9) 0%, transparent 100%);
        }

        .footer-text {
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.5rem;
          font-style: italic;
          color: #ffb6c1;
          margin-bottom: 1rem;
        }

        .footer-heart {
          font-size: 3rem;
          animation: heartBeat 1.5s ease-in-out infinite;
        }

        .footer-date {
          color: rgba(255,255,255,0.5);
          font-size: 0.9rem;
          margin-top: 1rem;
        }

        /* Mobile Responsive */
        @media (max-width: 768px) {
          .music-player {
            bottom: 15px;
            right: 15px;
            left: 15px;
          }

          .player-main {
            padding: 10px 15px;
            gap: 10px;
            justify-content: space-between;
            flex-wrap: wrap;
          }

          .play-btn {
            width: 40px;
            height: 40px;
            font-size: 1rem;
          }

          .track-info {
            min-width: 100px;
            flex: 1;
          }

          .track-name {
            font-size: 0.85rem;
          }

          .now-playing-indicator {
            display: none;
          }

          .control-btn {
            width: 32px;
            height: 32px;
            font-size: 0.8rem;
          }

          .volume-control {
            display: none;
          }

          .playlist {
            left: 0;
            right: 0;
            bottom: 65px;
            min-width: auto;
          }

          .nav {
            padding: 1rem;
            gap: 1rem;
            flex-wrap: wrap;
          }

          .nav-link {
            font-size: 0.75rem;
            letter-spacing: 1px;
          }

          .hero {
            padding: 1rem;
          }

          .hero-title {
            font-size: clamp(2.5rem, 12vw, 4rem);
          }

          .hero-names {
            font-size: clamp(1.2rem, 5vw, 2rem);
          }

          .hero-names .ampersand {
            margin: 0 0.5rem;
          }

          section {
            padding: 4rem 1rem;
          }

          .section-title {
            font-size: clamp(1.8rem, 8vw, 3rem);
          }

          .gallery {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .photo-frame img {
            height: 300px;
          }

          .envelope {
            max-width: 320px;
            height: 200px;
          }

          .envelope-flap {
            border-left: 160px solid transparent;
            border-right: 160px solid transparent;
            border-top: 80px solid #ff8fab;
          }

          .letter {
            padding: 1.5rem;
            height: 280px;
          }

          .letter-content {
            font-size: 1rem;
          }

          .timeline {
            padding-left: 40px;
          }

          .timeline::before {
            left: 15px;
          }

          .timeline-icon {
            left: -32px;
            width: 35px;
            height: 35px;
            font-size: 1rem;
          }

          .timeline-content {
            padding: 1rem;
          }

          .reasons-grid {
            grid-template-columns: 1fr;
          }

          .pulsing-heart {
            font-size: 4rem;
          }
        }

        @media (max-width: 480px) {
          .nav {
            gap: 0.75rem;
          }

          .nav-link {
            font-size: 0.7rem;
            padding: 0.3rem 0;
          }

          .hero-subtitle {
            font-size: 0.9rem;
            letter-spacing: 2px;
          }

          .envelope {
            max-width: 280px;
            height: 180px;
          }

          .envelope-flap {
            border-left: 140px solid transparent;
            border-right: 140px solid transparent;
            border-top: 70px solid #ff8fab;
          }

          .letter.visible {
            transform: translateY(-120px);
          }
        }
      `}</style>

      <FloatingHearts />
      <Sparkles />
      <MusicPlayer />

      <nav className="nav">
        <a href="#home" className="nav-link">Home</a>
        <a href="#gallery" className="nav-link">Gallery</a>
        <a href="#letter" className="nav-link">Love Letter</a>
        <a href="#story" className="nav-link">Our Story</a>
        <a href="#reasons" className="nav-link">Why I Love You</a>
      </nav>

      <section id="home" className="hero">
        <h1 className="hero-title">Forever Yours</h1>
        <p className="hero-subtitle">A love story written in the stars</p>
        <div className="hero-names">
          <span>Josh</span>
          <span className="ampersand">&</span>
          <span>Damilola</span>
        </div>
        <PulsingHeart />
        <div className="scroll-indicator">
          <span></span>
          <small style={{ color: '#ffb6c1', fontSize: '0.8rem' }}>Scroll</small>
        </div>
      </section>

      <section id="gallery">
        <h2 className="section-title">Our Precious Moments</h2>
        <PhotoGallery />
      </section>

      <section id="letter">
        <h2 className="section-title">A Letter From My Heart</h2>
        <LoveLetter />
      </section>

      <section id="story">
        <h2 className="section-title">Our Love Story</h2>
        <Timeline />
      </section>

      <section id="reasons">
        <h2 className="section-title">10 Reasons I Love You</h2>
        <ReasonsSection />
      </section>

      <footer className="footer">
        <p className="footer-text">"In all the world, there is no heart for me like yours."</p>
        <div className="footer-heart">💕</div>
        <p className="footer-date">Made with love • {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}