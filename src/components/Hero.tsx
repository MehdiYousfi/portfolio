import React, { useState, useEffect } from 'react';
import { ChevronDown, Code, Palette, Zap } from 'lucide-react';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [isTypingDone, setIsTypingDone] = useState(false);
  const [showTitle, setShowTitle] = useState(false);
  const fullText = 'Je transforme vos idées en expériences web modernes, performantes et sur-mesure.';

  useEffect(() => {
    // Apparition du titre avec fondu
    const titleTimer = setTimeout(() => {
      setShowTitle(true);
    }, 300);

    // Démarrage de l'effet typewriter sur le texte
    const startTyping = setTimeout(() => {
      let index = 0;
      const type = () => {
        if (index <= fullText.length) {
          setDisplayText(fullText.slice(0, index));
          index++;
          const randomDelay = 20 + Math.random() * 30; // frappe rapide
          setTimeout(type, randomDelay);
        } else {
          setIsTypingDone(true);
        }
      };
      type();
    }, 1000); // délai avant de commencer la frappe

    return () => {
      clearTimeout(titleTimer);
      clearTimeout(startTyping);
    };
  }, []);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-black via-gray-900 to-black"
    >
      {/* Halo subtil */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="space-y-8 animate-fade-in">
          {/* Icônes */}
          <div className="flex justify-center space-x-4 mb-8">
            <div className="p-3 bg-blue-500/20 rounded-full animate-pulse">
              <Code className="w-8 h-8 text-blue-400" />
            </div>
            <div className="p-3 bg-purple-500/20 rounded-full animate-pulse delay-200">
              <Palette className="w-8 h-8 text-purple-400" />
            </div>
            <div className="p-3 bg-green-500/20 rounded-full animate-pulse delay-400">
              <Zap className="w-8 h-8 text-green-400" />
            </div>
          </div>

          {/* Titre avec effet de fondu */}
          <h1 className={`text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight transition-opacity duration-1000 ${
            showTitle ? 'opacity-100' : 'opacity-0'
          }`}>
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Bonjour, je suis Mehdi, développeur web freelance.
            </span>
          </h1>

          {/* Paragraphe avec effet typewriter */}
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed min-h-[120px]">
            {displayText}
            {!isTypingDone && <span className="animate-[blink_1s_step-end_infinite]">|</span>}
          </p>

          {/* Boutons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-opacity duration-1000 ${
              isTypingDone ? 'opacity-100 delay-300' : 'opacity-0'
            }`}
          >
            <button
              onClick={() =>
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-blue-500/25 hover:scale-105 transition-all duration-300"
            >
              Voir mes projets
            </button>
            <button
              onClick={() =>
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="px-8 py-4 border-2 border-gray-600 text-gray-300 font-semibold rounded-lg hover:border-blue-400 hover:text-blue-400 transition-all duration-300"
            >
              Me contacter
            </button>
          </div>
        </div>
      </div>

      {/* Flèche scroll */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-400 hover:text-white transition-colors duration-300 animate-bounce"
      >
        <ChevronDown size={32} />
      </button>

      {/* Animation du curseur */}
      <style>{`
        @keyframes blink {
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
