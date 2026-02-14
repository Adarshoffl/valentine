import { useState } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  // Function to handle the envelope opening
  const handleOpen = () => {
    setIsOpen(true);
    triggerConfetti();
  };

  // Function to trigger the confetti explosion
  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    };

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      // Confetti from left and right
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);
  };

  return (
    <div className="min-h-screen bg-pink-100 flex items-center justify-center p-4">
      
      {!isOpen ? (
        // --- State 1: The Closed Envelope ---
        <motion.div
          className="cursor-pointer"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ repeat: Infinity, repeatType: "reverse", duration: 1 }}
          onClick={handleOpen}
        >
          <div className="bg-red-500 w-64 h-48 rounded-lg shadow-2xl flex items-center justify-center relative border-4 border-white">
            {/* Envelope Flap Design */}
            <div className="absolute top-0 w-0 h-0 border-l-[120px] border-l-transparent border-t-[90px] border-t-red-600 border-r-[120px] border-r-transparent"></div>
            
            <div className="z-10 bg-white px-6 py-2 rounded-full shadow-lg">
              <span className="text-red-500 font-bold text-xl">For You ❤️</span>
            </div>
          </div>
          <p className="text-center mt-6 text-pink-500 font-semibold animate-bounce">
            Tap to open...
          </p>
        </motion.div>
      ) : (
        // --- State 2: The Surprise Message ---
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="bg-white p-8 rounded-2xl shadow-2xl text-center max-w-md border-4 border-pink-300"
        >
          <h1 className="text-3xl font-bold text-pink-600 mb-4">
            Happy Valentine's Day! 💖
          </h1>
          
          <img 
            src="https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif" 
            alt="Love Gif" 
            className="w-full rounded-lg mb-6 shadow-sm"
          />

          <p className="text-gray-600 text-lg mb-6">
            You are the best thing that ever happened to me. 
            <br/>
            <strong>Will you be my Valentine?</strong>
          </p>

          <div className="flex justify-center gap-4">
            <button 
              onClick={() => alert("Yay! I love you! ❤️")}
              className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-6 rounded-full transition transform hover:scale-105 shadow-md"
            >
              YES! 😍
            </button>
            <button 
              onClick={() => alert("Nice try! You have to say yes 😉")}
              className="bg-gray-200 hover:bg-gray-300 text-gray-600 font-bold py-3 px-6 rounded-full transition"
            >
              No 😢
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default App;