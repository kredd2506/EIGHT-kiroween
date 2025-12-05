import { useState } from 'react';

const fortunes = [
  "It is certain",
  "Without a doubt",
  "Yes definitely",
  "You may rely on it",
  "As I see it, yes",
  "Most likely",
  "Outlook good",
  "Signs point to yes",
  "Reply hazy, try again",
  "Ask again later",
  "Cannot predict now",
  "Concentrate and ask again",
  "Don't count on it",
  "My reply is no",
  "My sources say no",
  "Outlook not so good",
  "Very doubtful"
];

export default function Magic8Ball() {
  const [isShaking, setIsShaking] = useState(false);
  const [showFortune, setShowFortune] = useState(false);
  const [fortune, setFortune] = useState("");
  const [isRevealing, setIsRevealing] = useState(false);

  const shakeBall = () => {
    if (isShaking) return;
    
    setIsShaking(true);
    setShowFortune(false);
    setIsRevealing(false);
    
    setTimeout(() => {
      setIsShaking(false);
      setFortune(fortunes[Math.floor(Math.random() * fortunes.length)]);
      setIsRevealing(true);
      setTimeout(() => {
        setShowFortune(true);
      }, 300);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 flex flex-col items-center justify-center p-8">
      <h1 className="text-3xl font-bold text-white mb-2 tracking-wide">Magic 8-Ball</h1>
      <p className="text-purple-300 mb-8 text-sm">Click the ball to reveal your fortune</p>
      
      {/* Ball Container with Shadow */}
      <div className="relative">
        {/* Shadow */}
        <div 
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 h-8 bg-black/40 rounded-full blur-xl"
          style={{
            transform: `translateX(-50%) scale(${isShaking ? 1.1 : 1})`,
            transition: 'transform 0.3s ease'
          }}
        />
        
        {/* Main Ball */}
        <div
          onClick={shakeBall}
          className={`relative w-72 h-72 rounded-full cursor-pointer select-none ${
            isShaking ? 'animate-pulse' : ''
          }`}
          style={{
            background: `
              radial-gradient(circle at 30% 25%, #4a4a4a 0%, #1a1a1a 25%, #000000 60%, #0a0a0a 100%)
            `,
            boxShadow: `
              inset -20px -20px 60px rgba(0,0,0,0.8),
              inset 20px 20px 40px rgba(80,80,80,0.3),
              0 20px 60px rgba(0,0,0,0.6),
              0 0 100px rgba(100,50,150,0.2)
            `,
            transform: isShaking 
              ? `rotate(${Math.random() * 10 - 5}deg) translate(${Math.random() * 6 - 3}px, ${Math.random() * 6 - 3}px)` 
              : 'rotate(0deg)',
            transition: isShaking ? 'none' : 'transform 0.3s ease'
          }}
        >
          {/* Glossy Highlight - Top */}
          <div
            className="absolute top-4 left-8 w-32 h-20 rounded-full opacity-40"
            style={{
              background: 'linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 100%)',
              filter: 'blur(8px)',
              transform: 'rotate(-20deg)'
            }}
          />
          
          {/* Secondary Highlight */}
          <div
            className="absolute top-8 left-12 w-16 h-10 rounded-full opacity-60"
            style={{
              background: 'linear-gradient(180deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 100%)',
              filter: 'blur(4px)',
              transform: 'rotate(-25deg)'
            }}
          />
          
          {/* White Circle / Window */}
          <div
            className="absolute top-1/2 left-1/2 w-28 h-28 rounded-full flex items-center justify-center"
            style={{
              transform: 'translate(-50%, -50%)',
              background: `
                radial-gradient(circle at 40% 35%, #ffffff 0%, #f0f0f0 50%, #d8d8d8 100%)
              `,
              boxShadow: `
                inset 0 2px 8px rgba(0,0,0,0.1),
                inset 0 -4px 12px rgba(0,0,0,0.15),
                0 0 20px rgba(0,0,0,0.3)
              `
            }}
          >
            {/* Content - 8 or Fortune */}
            {!showFortune ? (
              <span 
                className="text-6xl font-black text-black select-none"
                style={{
                  fontFamily: 'Arial Black, sans-serif',
                  textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
                  opacity: isRevealing ? 0 : 1,
                  transition: 'opacity 0.3s ease'
                }}
              >
                8
              </span>
            ) : (
              <div 
                className="w-24 h-24 rounded-full flex items-center justify-center p-2"
                style={{
                  background: 'linear-gradient(145deg, #1a237e 0%, #0d1442 100%)',
                  opacity: showFortune ? 1 : 0,
                  transition: 'opacity 0.5s ease'
                }}
              >
                {/* Triangle */}
                <div className="relative w-full h-full flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-20 h-20 absolute">
                    <polygon
                      points="50,10 90,85 10,85"
                      fill="none"
                      stroke="rgba(100,140,255,0.6)"
                      strokeWidth="2"
                    />
                  </svg>
                  <p 
                    className="text-center text-xs font-medium leading-tight px-1 z-10"
                    style={{ 
                      color: '#8ba4ff',
                      textShadow: '0 0 10px rgba(100,140,255,0.8)'
                    }}
                  >
                    {fortune}
                  </p>
                </div>
              </div>
            )}
          </div>
          
          {/* Rim Highlight */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%, transparent 100%)',
            }}
          />
        </div>
      </div>
      
      <p className="text-purple-400/60 text-xs mt-12 italic">
        {isShaking ? "Consulting the spirits..." : "Ask a yes/no question, then click"}
      </p>
    </div>
  );
}
