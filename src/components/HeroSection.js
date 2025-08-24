import React from 'react';
import { Cloud, Brain, BookOpen, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const navigate = useNavigate();

  const handleStartStudying = () => {
    navigate('/upload');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black-primary">
      {/* Background with black gradient */}
      <div className="absolute inset-0 bg-hero-gradient opacity-95"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 text-gold/20 animate-float">
          <Cloud size={80} />
        </div>
        <div className="absolute top-40 right-20 text-emerald/20 animate-float" style={{ animationDelay: '1s' }}>
          <Brain size={60} />
        </div>
        <div className="absolute bottom-40 left-20 text-sapphire/20 animate-float" style={{ animationDelay: '2s' }}>
          <BookOpen size={70} />
        </div>
        <div className="absolute bottom-20 right-10 text-amethyst/20 animate-float" style={{ animationDelay: '3s' }}>
          <Zap size={50} />
        </div>
      </div>

      {/* Floating elegant orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-gold rounded-full animate-pulse-slow shadow-gold"></div>
        <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-emerald rounded-full animate-pulse-slow shadow-emerald" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute bottom-1/3 left-1/3 w-5 h-5 bg-sapphire rounded-full animate-pulse-slow shadow-sapphire" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/4 right-1/4 w-2 h-2 bg-amethyst rounded-full animate-pulse-slow shadow-amethyst" style={{ animationDelay: '1.5s' }}></div>
      </div>

      {/* Sparkling stars */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-gold rounded-full animate-sparkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${1 + Math.random()}s`
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="animate-fade-in">
          {/* AWS Badge with elegant styling */}
          <div className="inline-flex items-center bg-black-secondary/80 backdrop-blur-custom rounded-full px-6 py-3 mb-8 border border-gold/30 shadow-gold">
            <div className="w-3 h-3 bg-gold rounded-full mr-3 animate-pulse"></div>
            <span className="text-white text-sm font-medium">Powered by AWS Bedrock & S3</span>
          </div>

          {/* Main heading with gradient text */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="text-white">Your AI Study Partner,</span>
            <span className="block gradient-text gold-text-shadow">Powered by AWS</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl sm:text-2xl text-silver mb-8 max-w-3xl mx-auto leading-relaxed">
            Transform your study materials into interactive learning experiences with AI-powered insights, 
            smart question generation, and personalized recommendations.
          </p>

          {/* CTA Button with elegant glow */}
          <button 
            onClick={handleStartStudying}
            className="btn-primary text-lg px-8 py-4 text-2xl shadow-gold hover:shadow-emerald animate-glow"
          >
            Start Studying
          </button>

          {/* Feature highlights with elegant styling */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-gold to-gold-light rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-gold">
                <Cloud className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-white font-semibold">AI-Powered Learning</h3>
              <p className="text-silver text-sm">Smart content analysis</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald to-emerald-light rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-emerald">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-white font-semibold">Question Generation</h3>
              <p className="text-silver text-sm">Automated quiz creation</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-sapphire to-sapphire-light rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-sapphire">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-white font-semibold">Smart Recommendations</h3>
              <p className="text-silver text-sm">Personalized content</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator with elegant glow */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gold/50 rounded-full flex justify-center shadow-gold">
          <div className="w-1 h-3 bg-gold rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection; 