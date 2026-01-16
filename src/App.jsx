import React, { useState, useEffect } from 'react';

const sports = {
  'Basketball': { 
    icon: '🏀', 
    color: '#ff6b35',
    drills: [
      { id: 'b1', title: '20 Layups', difficulty: 'easy', tokens: 50, duration: '10 min', description: 'Practice fundamental layup technique' },
      { id: 'b2', title: 'Free Throws', difficulty: 'medium', tokens: 100, duration: '15 min', description: 'Improve shooting accuracy' },
      { id: 'b3', title: '3-Point Shooting', difficulty: 'hard', tokens: 150, duration: '20 min', description: 'Master long-range shooting' }
    ]
  },
  'Soccer': { 
    icon: '⚽', 
    color: '#10b981',
    drills: [
      { id: 's1', title: 'Dribbling Cones', difficulty: 'easy', tokens: 50, duration: '10 min', description: 'Navigate through cone patterns' },
      { id: 's2', title: 'Passing Accuracy', difficulty: 'medium', tokens: 100, duration: '15 min', description: 'Practice precise passing' },
      { id: 's3', title: 'Shooting Practice', difficulty: 'hard', tokens: 150, duration: '20 min', description: 'Score from different angles' }
    ]
  },
  'Running': { 
    icon: '🏃', 
    color: '#ef4444',
    drills: [
      { id: 'r1', title: '5K Run', difficulty: 'medium', tokens: 100, duration: '25 min', description: 'Complete a 5 kilometer run' },
      { id: 'r2', title: 'Sprint Intervals', difficulty: 'hard', tokens: 150, duration: '20 min', description: 'High-intensity sprint training' },
      { id: 'r3', title: 'Recovery Jog', difficulty: 'easy', tokens: 50, duration: '15 min', description: 'Light jog for recovery' }
    ]
  },
  'Swimming': { 
    icon: '🏊', 
    color: '#06b6d4',
    drills: [
      { id: 'sw1', title: 'Freestyle Laps', difficulty: 'easy', tokens: 50, duration: '20 min', description: 'Swim continuous freestyle' },
      { id: 'sw2', title: 'Butterfly Technique', difficulty: 'hard', tokens: 150, duration: '25 min', description: 'Master butterfly stroke' },
      { id: 'sw3', title: 'Turn Practice', difficulty: 'medium', tokens: 100, duration: '18 min', description: 'Perfect flip turns' }
    ]
  },
  'Tennis': { 
    icon: '🎾', 
    color: '#f59e0b',
    drills: [
      { id: 't1', title: 'Serve Practice', difficulty: 'medium', tokens: 100, duration: '20 min', description: 'Improve serve accuracy' },
      { id: 't2', title: 'Forehand Drills', difficulty: 'easy', tokens: 50, duration: '15 min', description: 'Perfect forehand technique' },
      { id: 't3', title: 'Volley Practice', difficulty: 'hard', tokens: 150, duration: '22 min', description: 'Net play techniques' }
    ]
  },
  'Boxing': { 
    icon: '🥊', 
    color: '#6b7280',
    drills: [
      { id: 'bx1', title: 'Shadow Boxing', difficulty: 'easy', tokens: 50, duration: '10 min', description: 'Practice combinations' },
      { id: 'bx2', title: 'Heavy Bag', difficulty: 'medium', tokens: 100, duration: '15 min', description: 'Power punching' },
      { id: 'bx3', title: 'Speed Bag', difficulty: 'hard', tokens: 150, duration: '12 min', description: 'Hand-eye coordination' }
    ]
  },
  'Yoga': { 
    icon: '🧘', 
    color: '#8b5cf6',
    drills: [
      { id: 'y1', title: 'Sun Salutation', difficulty: 'easy', tokens: 50, duration: '15 min', description: 'Flowing sequence' },
      { id: 'y2', title: 'Balance Poses', difficulty: 'medium', tokens: 100, duration: '20 min', description: 'Improve stability' },
      { id: 'y3', title: 'Power Flow', difficulty: 'hard', tokens: 150, duration: '30 min', description: 'Challenging vinyasa' }
    ]
  },
  'Cycling': { 
    icon: '🚴', 
    color: '#3b82f6',
    drills: [
      { id: 'c1', title: 'Steady Ride', difficulty: 'easy', tokens: 50, duration: '30 min', description: 'Maintain consistent pace' },
      { id: 'c2', title: 'Hill Climbing', difficulty: 'hard', tokens: 150, duration: '25 min', description: 'Conquer inclines' },
      { id: 'c3', title: 'Sprint Intervals', difficulty: 'medium', tokens: 100, duration: '20 min', description: 'High-speed bursts' }
    ]
  }
};

const ranks = ['Novice', 'Beginner', 'Starter', 'Intermediate', 'Skilled', 'Epic', 'Beast', 'ALL-STAR'];
const rankThresholds = [0, 100, 300, 600, 1000, 1500, 2200, 3000];

const bosses = [
  {
    id: 'boss1',
    name: 'Speed Demon',
    icon: '⚡',
    color: '#fbbf24',
    health: 100,
    maxHealth: 100,
    reward: 500,
    requirement: 'Complete 5 hard drills',
    description: 'A lightning-fast challenger who tests your speed and agility',
    attacks: [
      { name: 'Lightning Strike', damage: 15, description: 'Quick burst exercise' },
      { name: 'Thunder Clap', damage: 25, description: 'Power move challenge' },
      { name: 'Storm Surge', damage: 35, description: 'Endurance test' }
    ]
  },
  {
    id: 'boss2',
    name: 'Iron Guardian',
    icon: '🛡️',
    color: '#ef4444',
    health: 150,
    maxHealth: 150,
    reward: 750,
    requirement: 'Reach Epic rank',
    description: 'A formidable opponent with immense strength and defense',
    attacks: [
      { name: 'Shield Bash', damage: 20, description: 'Strength exercise' },
      { name: 'Iron Wall', damage: 30, description: 'Defensive stance hold' },
      { name: 'Crushing Blow', damage: 40, description: 'Maximum power effort' }
    ]
  },
  {
    id: 'boss3',
    name: 'Phoenix Master',
    icon: '🔥',
    color: '#f59e0b',
    health: 200,
    maxHealth: 200,
    reward: 1000,
    requirement: 'Complete all sport drills',
    description: 'The ultimate challenge - rise from the ashes and claim victory',
    attacks: [
      { name: 'Fire Storm', damage: 25, description: 'Intense cardio burst' },
      { name: 'Phoenix Rise', damage: 35, description: 'Recovery and power combo' },
      { name: 'Inferno', damage: 50, description: 'Final challenge sequence' }
    ]
  }
];

const challenges = [
  { id: 'ch1', title: 'Complete 5 Drills', description: 'Finish any 5 drills', reward: 100, progress: 0, target: 5 },
  { id: 'ch2', title: 'Try All Sports', description: 'Complete at least 1 drill from each sport', reward: 200, progress: 0, target: 8 },
  { id: 'ch3', title: 'Hard Mode', description: 'Complete 3 hard difficulty drills', reward: 300, progress: 0, target: 3 },
  { id: 'ch4', title: 'Week Warrior', description: 'Complete drills for 7 consecutive days', reward: 500, progress: 0, target: 7 }
];

function getRank(tokens) {
  for (let i = ranks.length - 1; i >= 0; i--) {
    if (tokens >= rankThresholds[i]) return ranks[i];
  }
  return 'Novice';
}

const HomeIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const SportIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

const UserIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const BossIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const TrophyIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const ClockIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

const HeartIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
  </svg>
);

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedSport, setSelectedSport] = useState(null);
  const [selectedDrill, setSelectedDrill] = useState(null);
  const [tokens, setTokens] = useState(0);
  const [completedDrills, setCompletedDrills] = useState([]);
  const [streak, setStreak] = useState(0);
  const [lastActive, setLastActive] = useState(null);
  const [showAnimation, setShowAnimation] = useState(false);
  const [animatingTokens, setAnimatingTokens] = useState(0);
  const [drillStartTime, setDrillStartTime] = useState(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [defeatedBosses, setDefeatedBosses] = useState([]);
  const [currentBoss, setCurrentBoss] = useState(null);
  const [bossHealth, setBossHealth] = useState(100);

  useEffect(() => {
    const saved = localStorage.getItem('athlex');
    if (saved) {
      const data = JSON.parse(saved);
      setTokens(data.tokens || 0);
      setCompletedDrills(data.completedDrills || []);
      setStreak(data.streak || 0);
      setLastActive(data.lastActive || null);
      setDefeatedBosses(data.defeatedBosses || []);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('athlex', JSON.stringify({ 
      tokens, 
      completedDrills, 
      streak, 
      lastActive,
      defeatedBosses
    }));
  }, [tokens, completedDrills, streak, lastActive, defeatedBosses]);

  useEffect(() => {
    let interval;
    if (drillStartTime) {
      interval = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - drillStartTime) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [drillStartTime]);

  const currentRank = getRank(tokens);
  const nextThreshold = rankThresholds[ranks.indexOf(currentRank) + 1] || rankThresholds[rankThresholds.length - 1];
  const currentThreshold = rankThresholds[ranks.indexOf(currentRank)];
  const progress = currentRank === 'ALL-STAR' ? 100 : 
    ((tokens - currentThreshold) / (nextThreshold - currentThreshold)) * 100;

  const startDrill = (drill) => {
    setSelectedDrill(drill);
    setDrillStartTime(Date.now());
    setElapsedTime(0);
    setCurrentPage('drill-detail');
  };

  const completeDrill = (drill) => {
    if (!completedDrills.includes(drill.id)) {
      setAnimatingTokens(drill.tokens);
      setShowAnimation(true);
      setTimeout(() => {
        setTokens(tokens + drill.tokens);
        setCompletedDrills([...completedDrills, drill.id]);
        
        const today = new Date().toDateString();
        if (lastActive !== today) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          if (lastActive === yesterday.toDateString()) {
            setStreak(streak + 1);
          } else {
            setStreak(1);
          }
          setLastActive(today);
        }
        
        setShowAnimation(false);
        setAnimatingTokens(0);
        setDrillStartTime(null);
        setElapsedTime(0);
        setCurrentPage('home');
      }, 1000);
    }
  };

  const startBossBattle = (boss) => {
    setCurrentBoss(boss);
    setBossHealth(boss.maxHealth);
    setCurrentPage('boss-battle');
  };

  const performAttack = (attack) => {
    const newHealth = Math.max(0, bossHealth - attack.damage);
    setBossHealth(newHealth);
    
    if (newHealth === 0) {
      setTimeout(() => {
        setTokens(tokens + boss.reward);
        setDefeatedBosses([...defeatedBosses, boss.id]);
        setCurrentBoss(null);
        setCurrentPage('home');
      }, 1000);
    }
  };

  const getChallengeProgress = (challenge) => {
    switch(challenge.id) {
      case 'ch1':
        return Math.min(completedDrills.length, challenge.target);
      case 'ch2':
        const uniqueSports = new Set(completedDrills.map(d => d[0]));
        return Math.min(uniqueSports.size, challenge.target);
      case 'ch3':
        const hardDrills = completedDrills.filter(d => {
          const allDrills = Object.values(sports).flatMap(s => s.drills);
          const drill = allDrills.find(dr => dr.id === d);
          return drill && drill.difficulty === 'hard';
        });
        return Math.min(hardDrills.length, challenge.target);
      case 'ch4':
        return Math.min(streak, challenge.target);
      default:
        return 0;
    }
  };

  // Navigation Component
  const Navigation = () => (
    <nav className="nav">
      <button 
        onClick={() => setCurrentPage('home')}
        className={`nav-item ${currentPage === 'home' ? 'active' : ''}`}
      >
        <HomeIcon />
        <span>Home</span>
      </button>
      <button 
        onClick={() => setCurrentPage('profile')}
        className={`nav-item ${currentPage === 'profile' ? 'active' : ''}`}
      >
        <UserIcon />
        <span>Profile</span>
      </button>
      <button 
        onClick={() => setCurrentPage('challenges')}
        className={`nav-item ${currentPage === 'challenges' ? 'active' : ''}`}
      >
        <TrophyIcon />
        <span>Challenges</span>
      </button>
      <button 
        onClick={() => setCurrentPage('boss')}
        className={`nav-item ${currentPage === 'boss' ? 'active' : ''}`}
      >
        <BossIcon />
        <span>Boss</span>
      </button>
    </nav>
  );

  // Home Page with Sports
  if (currentPage === 'home') {
    if (selectedSport && selectedDrill) {
      // Drill Detail View
      const isCompleted = completedDrills.includes(selectedDrill.id);
      
      return (
        <div className="app">
          <Navigation />
          <div className="container">
            <button onClick={() => setSelectedDrill(null)} className="back-btn">
              ← Back to {selectedSport}
            </button>

            <div className="drill-detail">
              <h2 className="drill-detail-title">{selectedDrill.title}</h2>
              
              <div className="drill-info">
                <div className="info-item">
                  <ClockIcon />
                  <span>{selectedDrill.duration}</span>
                </div>
                <div className="info-item">
                  <TrophyIcon />
                  <span>+{selectedDrill.tokens} tokens</span>
                </div>
              </div>

              <div className="drill-instructions">
                <h3>Instructions</h3>
                <p>{selectedDrill.description}</p>
              </div>

              <div className="timer-display">
                <h3>Timer</h3>
                <div className="timer">
                  {Math.floor(elapsedTime / 60)}:{(elapsedTime % 60).toString().padStart(2, '0')}
                </div>
              </div>

              <button 
                onClick={() => completeDrill(selectedDrill)}
                disabled={isCompleted}
                className={`complete-btn ${isCompleted ? 'disabled' : 'active'}`}
              >
                {isCompleted ? 'Already Completed' : 'Complete Drill'}
              </button>
            </div>
          </div>
        </div>
      );
    } else if (selectedSport) {
      // Drills List View
      const sport = sports[selectedSport];
      
      return (
        <div className="app">
          <Navigation />
          <div className="container">
            <button onClick={() => setSelectedSport(null)} className="back-btn">
              ← Back to Home
            </button>

            <div className="sport-header">
              <span className="sport-icon">{sport.icon}</span>
              <h2 className="sport-title">{selectedSport}</h2>
              <p className="sport-subtitle">Choose a drill to complete</p>
            </div>

            <div className="drills-grid">
              {sport.drills.map((drill) => {
                const isCompleted = completedDrills.includes(drill.id);
                const difficultyColor = drill.difficulty === 'easy' ? '#10b981' : 
                                       drill.difficulty === 'medium' ? '#f59e0b' : '#ef4444';

                return (
                  <div key={drill.id} className={`drill-card ${isCompleted ? 'completed' : ''}`}>
                    {isCompleted && <div className="completed-check"><CheckIcon /></div>}
                    
                    <div className="drill-header">
                      <span className="difficulty-badge" style={{ backgroundColor: difficultyColor }}>
                        {drill.difficulty.toUpperCase()}
                      </span>
                      <div className="drill-duration">
                        <ClockIcon />
                        <span>{drill.duration}</span>
                      </div>
                    </div>
                    
                    <h3 className="drill-title">{drill.title}</h3>
                    <p className="drill-description">{drill.description}</p>
                    
                    <div className="drill-reward">
                      <TrophyIcon />
                      <span>+{drill.tokens} tokens</span>
                    </div>
                    
                    <button 
                      onClick={() => setSelectedDrill(drill)}
                      disabled={isCompleted}
                      className={`drill-btn ${isCompleted ? 'completed' : 'active'}`}
                    >
                      {isCompleted ? '✓ Completed' : 'Start Drill'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    } else {
      // Home View with Sports Grid
      return (
        <div className="app">
          <Navigation />
          <div className="container">
            <div className="header">
              <h1 className="title">ATHLEX</h1>
              <p className="subtitle">Your global coach for loved sports</p>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-header">
                  <span className="stat-value">{currentRank}</span>
                  <TrophyIcon />
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${progress}%` }} />
                </div>
                <div className="stat-label">
                  {currentRank !== 'ALL-STAR' ? `${nextThreshold - tokens} tokens to next rank` : 'Maximum rank!'}
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-header">
                  <span className="stat-value token">{tokens}</span>
                  <TrophyIcon />
                </div>
                <div className="stat-label">Total Tokens</div>
              </div>

              <div className="stat-card">
                <div className="stat-header">
                  <span className="stat-value streak">{streak} 🔥</span>
                </div>
                <div className="stat-label">Day Streak</div>
              </div>
            </div>

            <h2 className="section-title">Choose Your Sport</h2>
            
            <div className="sports-grid">
              {Object.entries(sports).map(([name, sport]) => (
                <button
                  key={name}
                  onClick={() => setSelectedSport(name)}
                  className="sport-card"
                  style={{ backgroundColor: sport.color }}
                >
                  <span className="sport-icon">{sport.icon}</span>
                  <span className="sport-name">{name}</span>
                  <div className="sport-progress">
                    {sport.drills.filter(d => completedDrills.includes(d.id)).length}/{sport.drills.length} completed
                  </div>
                </button>
              ))}
            </div>
          </div>

          {showAnimation && (
            <div className="token-animation">
              <div className="token-popup">
                <span className="token-gain">+{animatingTokens}</span>
                <TrophyIcon />
              </div>
            </div>
          )}
        </div>
      );
    }
  }

  // Profile Page
  if (currentPage === 'profile') {
    const totalDrills = Object.values(sports).reduce((acc, sport) => acc + sport.drills.length, 0);
    const completionRate = ((completedDrills.length / totalDrills) * 100).toFixed(1);
    
    return (
      <div className="app">
        <Navigation />
        <div className="container">
          <h2 className="page-title">Your Profile</h2>
          
          <div className="profile-stats">
            <div className="profile-card">
              <h3>Rank Progress</h3>
              <div className="rank-display">
                <span className="current-rank">{currentRank}</span>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${progress}%` }} />
                </div>
                <span className="rank-tokens">{tokens} tokens</span>
              </div>
            </div>

            <div className="profile-card">
              <h3>Training Stats</h3>
              <div className="stats-list">
                <div className="stat-item">
                  <span>Completed Drills</span>
                  <span className="stat-value">{completedDrills.length}</span>
                </div>
                <div className="stat-item">
                  <span>Completion Rate</span>
                  <span className="stat-value">{completionRate}%</span>
                </div>
                <div className="stat-item">
                  <span>Current Streak</span>
                  <span className="stat-value">{streak} days</span>
                </div>
                <div className="stat-item">
                  <span>Bosses Defeated</span>
                  <span className="stat-value">{defeatedBosses.length}</span>
                </div>
              </div>
            </div>

            <div className="profile-card">
              <h3>Sport Progress</h3>
              <div className="sport-progress-list">
                {Object.entries(sports).map(([name, sport]) => {
                  const completed = sport.drills.filter(d => completedDrills.includes(d.id)).length;
                  const percentage = (completed / sport.drills.length) * 100;
                  
                  return (
                    <div key={name} className="sport-progress-item">
                      <div className="sport-progress-header">
                        <span className="sport-progress-icon">{sport.icon}</span>
                        <span className="sport-progress-name">{name}</span>
                        <span className="sport-progress-count">{completed}/{sport.drills.length}</span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${percentage}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Challenges Page
  if (currentPage === 'challenges') {
    return (
      <div className="app">
        <Navigation />
        <div className="container">
          <h2 className="page-title">Challenges</h2>
          
          <div className="challenges-grid">
            {challenges.map((challenge) => {
              const progress = getChallengeProgress(challenge);
              const isCompleted = progress >= challenge.target;
              const percentage = (progress / challenge.target) * 100;
              
              return (
                <div key={challenge.id} className={`challenge-card ${isCompleted ? 'completed' : ''}`}>
                  {isCompleted && <div className="completed-check"><CheckIcon /></div>}
                  
                  <h3 className="challenge-title">{challenge.title}</h3>
                  <p className="challenge-description">{challenge.description}</p>
                  
                  <div className="challenge-progress">
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${percentage}%` }} />
                    </div>
                    <span className="challenge-count">{progress}/{challenge.target}</span>
                  </div>
                  
                  <div className="challenge-reward">
                    <TrophyIcon />
                    <span>+{challenge.reward} tokens</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Boss Battle Page
  if (currentPage === 'boss') {
    if (currentBoss) {
      // Active Boss Battle
      const healthPercentage = (bossHealth / currentBoss.maxHealth) * 100;
      
      return (
        <div className="app">
          <Navigation />
          <div className="container">
            <button onClick={() => setCurrentBoss(null)} className="back-btn">
              ← Back to Boss Selection
            </button>

            <div className="boss-battle">
              <div className="boss-info">
                <div className="boss-header">
                  <span className="boss-icon">{currentBoss.icon}</span>
                  <h2 className="boss-name">{currentBoss.name}</h2>
                </div>
                
                <div className="boss-health">
                  <div className="health-bar">
                    <div className="health-fill" style={{ width: `${healthPercentage}%`, backgroundColor: currentBoss.color }} />
                  </div>
                  <span className="health-text">{bossHealth}/{currentBoss.maxHealth} HP</span>
                </div>

                <p className="boss-description">{currentBoss.description}</p>
              </div>

              <div className="boss-attacks">
                <h3>Choose Your Attack</h3>
                <div className="attacks-grid">
                  {currentBoss.attacks.map((attack, index) => (
                    <button
                      key={index}
                      onClick={() => performAttack(attack)}
                      disabled={bossHealth === 0}
                      className="attack-btn"
                    >
                      <h4>{attack.name}</h4>
                      <p>{attack.description}</p>
                      <span className="damage">-{attack.damage} HP</span>
                    </button>
                  ))}
                </div>
              </div>

              {bossHealth === 0 && (
                <div className="victory-message">
                  <h3>Victory!</h3>
                  <p>You defeated {currentBoss.name}!</p>
                  <span className="reward-display">+{currentBoss.reward} tokens</span>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    } else {
      // Boss Selection
      return (
        <div className="app">
          <Navigation />
          <div className="container">
            <h2 className="page-title">Boss Challenges</h2>
            
            <div className="bosses-grid">
              {bosses.map((boss) => {
                const isDefeated = defeatedBosses.includes(boss.id);
                const canChallenge = !isDefeated && (
                  (boss.id === 'boss1' && completedDrills.filter(d => {
                    const allDrills = Object.values(sports).flatMap(s => s.drills);
                    const drill = allDrills.find(dr => dr.id === d);
                    return drill && drill.difficulty === 'hard';
                  }).length >= 5) ||
                  (boss.id === 'boss2' && currentRank === 'Epic') ||
                  (boss.id === 'boss3' && completedDrills.length === Object.values(sports).reduce((acc, sport) => acc + sport.drills.length, 0))
                );

                return (
                  <div key={boss.id} className={`boss-card ${isDefeated ? 'defeated' : ''} ${!canChallenge && !isDefeated ? 'locked' : ''}`}>
                    {isDefeated && <div className="defeated-badge"><CheckIcon /> DEFEATED</div>}
                    {!canChallenge && !isDefeated && <div className="locked-badge">🔒 LOCKED</div>}
                    
                    <div className="boss-icon" style={{ fontSize: '3rem' }}>{boss.icon}</div>
                    <h3 className="boss-name">{boss.name}</h3>
                    <p className="boss-description">{boss.description}</p>
                    
                    <div className="boss-stats">
                      <div className="boss-stat">
                        <span>Health:</span>
                        <span>{boss.maxHealth} HP</span>
                      </div>
                      <div className="boss-stat">
                        <span>Reward:</span>
                        <span>+{boss.reward} tokens</span>
                      </div>
                    </div>
                    
                    <div className="boss-requirement">
                      <strong>Requirement:</strong> {boss.requirement}
                    </div>
                    
                    <button 
                      onClick={() => startBossBattle(boss)}
                      disabled={!canChallenge || isDefeated}
                      className={`boss-btn ${isDefeated ? 'defeated' : canChallenge ? 'available' : 'locked'}`}
                    >
                      {isDefeated ? 'Already Defeated' : canChallenge ? 'Challenge Boss' : 'Requirement Not Met'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }
  }

  return null;
}