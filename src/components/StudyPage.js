import React, { useState } from 'react';
import { ArrowLeft, Play, Pause, SkipBack, SkipForward, Youtube, FileText, Brain, Zap, Music, BookOpen, Target, Lightbulb, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StudyPage = () => {
  const navigate = useNavigate();
  const [currentDocument] = useState({
    title: "Machine Learning Fundamentals",
    content: "Machine learning is a subset of artificial intelligence that enables systems to learn and improve from experience without explicit programming. It involves algorithms that can identify patterns in data and make predictions or decisions based on that data. The field encompasses various approaches including supervised learning, unsupervised learning, and reinforcement learning. Supervised learning uses labeled training data to teach models, while unsupervised learning finds hidden patterns in unlabeled data. Reinforcement learning involves training agents to make sequences of decisions by rewarding desired behaviors."
  });
  
  const [generatedQuestions, setGeneratedQuestions] = useState([
    "1. What are the main types of machine learning approaches?",
    "2. How does supervised learning differ from unsupervised learning?",
    "3. What is the role of algorithms in machine learning?",
    "4. How do machine learning systems improve over time?",
    "5. What is the relationship between AI and machine learning?"
  ]);

  const [youtubeVideos] = useState([
    "Introduction to Machine Learning",
    "Supervised vs Unsupervised Learning",
    "Machine Learning Algorithms Explained"
  ]);

  const [currentSong, setCurrentSong] = useState({
    name: "Study Focus",
    artist: "AI Assistant",
    isPlaying: false
  });

  const [summary, setSummary] = useState("This document covers fundamental concepts in machine learning, including different learning approaches, algorithm roles, and the relationship between AI and ML. Key topics include supervised learning, unsupervised learning, and reinforcement learning methodologies.");

  const handleGenerateQuestions = () => {
    // Simulate AI generating new questions
    const newQuestions = [
      "1. How to implement neural networks in practice?",
      "2. What are the key differences between deep learning and traditional ML?",
      "3. How to evaluate machine learning model performance?",
      "4. What are the common challenges in ML implementation?",
      "5. How to choose the right algorithm for a specific problem?"
    ];
    setGeneratedQuestions(newQuestions);
  };

  const togglePlayPause = () => {
    setCurrentSong(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
  };

  const handleBrowseYoutube = () => {
    // Simulate opening YouTube search
    alert("Opening YouTube search for: " + currentDocument.title);
  };

  const handleVerifyWikipedia = () => {
    // Simulate Wikipedia verification
    alert("Verifying content on Wikipedia...");
  };

  const handleSummarizeDocument = () => {
    // Simulate document summarization
    const newSummary = "AI-generated summary: This comprehensive overview of machine learning covers fundamental concepts, learning methodologies, and practical applications. The document emphasizes the importance of understanding different learning approaches and their real-world applications.";
    setSummary(newSummary);
  };

  const handleOptimizeDocument = () => {
    // Simulate document optimization
    alert("Optimizing document with AI...");
  };

  return (
    <div className="min-h-screen bg-black-primary">
      {/* Header */}
      <div className="bg-black-secondary border-b border-charcoal/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate('/upload')}
              className="flex items-center space-x-2 text-silver hover:text-gold transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Upload</span>
            </button>
            <h1 className="text-2xl font-bold text-gold">Utopia - AI Study Assistant</h1>
            <div className="w-20"></div> {/* Spacer for centering */}
          </div>
        </div>
      </div>

      {/* Subtle Gradient Bar */}
      <div className="h-1 bg-gradient-to-r from-gold/30 via-gold/20 to-transparent"></div>

      {/* Main Content */}
      <div className="flex h-screen">
        {/* Left Sidebar - AI Tools & Questions */}
        <div className="w-80 bg-black-secondary border-r border-charcoal/30 p-6">
          {/* AI Tools Section */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center">
              <Brain className="w-5 h-5 mr-2 text-gold" />
              AI Study Tools
            </h2>
            
            <button 
              onClick={handleGenerateQuestions}
              className="w-full bg-gold text-black font-semibold py-3 px-4 rounded-lg mb-4 hover:bg-gold-light transition-all duration-300"
            >
              <Target className="w-5 h-5 mr-2 inline" />
              Generate Questions
            </button>

            <button 
              onClick={handleSummarizeDocument}
              className="w-full bg-white text-black font-semibold py-3 px-4 rounded-lg mb-4 hover:bg-gray-100 transition-all duration-300"
            >
              <FileText className="w-5 h-5 mr-2 inline" />
              Summarize Document
            </button>

            <button 
              onClick={handleOptimizeDocument}
              className="w-full bg-gradient-to-r from-gold to-gold-light text-black font-bold py-3 px-4 rounded-lg hover:from-gold-light hover:to-gold transition-all duration-300"
            >
              <Zap className="w-5 h-5 mr-2 inline" />
              Optimize Document
            </button>
          </div>

          {/* Generated Questions Section */}
          <div className="bg-black-tertiary/50 border border-charcoal/30 rounded-lg p-4">
            <h3 className="text-white font-semibold mb-3 flex items-center">
              <Lightbulb className="w-4 h-4 mr-2 text-gold" />
              Generated Questions
            </h3>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {generatedQuestions.map((question, index) => (
                <div key={index} className="text-silver text-sm p-3 bg-black-secondary/50 rounded border border-charcoal/30 hover:border-gold/30 transition-colors">
                  {question}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 bg-black-primary/30 p-6 overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            {/* Document Header */}
            <div className="bg-black-secondary rounded-lg p-6 mb-6 border border-charcoal/30">
              <h2 className="text-3xl font-bold text-white mb-2">{currentDocument.title}</h2>
              <p className="text-silver">AI-Powered Study Document</p>
            </div>

            {/* Document Content */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed text-lg">
                  {currentDocument.content}
                </p>
              </div>
            </div>

            {/* Summary Display - Prominent Placement */}
            {summary && (
              <div className="mt-6 bg-black-secondary border border-gold/20 rounded-lg p-6">
                <h3 className="text-xl font-bold text-white mb-3 flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-gold" />
                  Document Summary
                </h3>
                <p className="text-silver leading-relaxed">{summary}</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar - Media & External Tools */}
        <div className="w-80 bg-black-secondary border-l border-charcoal/30 p-6">
          {/* Media Player Section */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center">
              <Music className="w-5 h-5 mr-2 text-gold" />
              Study Music
            </h2>
            
            <div className="bg-white rounded-lg p-4 shadow-lg">
              <div className="w-full h-32 bg-gray-100 rounded mb-3 flex items-center justify-center">
                <Music className="w-8 h-8 text-gray-500" />
              </div>
              <h4 className="text-black font-semibold mb-1">{currentSong.name}</h4>
              <p className="text-gray-600 text-sm mb-3">{currentSong.artist}</p>
              <div className="flex items-center justify-center space-x-2">
                <button className="p-2 hover:bg-gray-100 rounded">
                  <SkipBack className="w-5 h-5 text-gray-600" />
                </button>
                <button 
                  onClick={togglePlayPause}
                  className="p-2 hover:bg-gray-100 rounded"
                >
                  {currentSong.isPlaying ? (
                    <Pause className="w-5 h-5 text-gray-600" />
                  ) : (
                    <Play className="w-5 h-5 text-gray-600" />
                  )}
                </button>
                <div className="w-1 h-5 bg-gray-300 rounded"></div>
                <button className="p-2 hover:bg-gray-100 rounded">
                  <SkipForward className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
          </div>

          {/* External Tools Section */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center">
              <Settings className="w-5 h-5 mr-2 text-gold" />
              External Tools
            </h2>
            
            <button 
              onClick={handleBrowseYoutube}
              className="w-full bg-white text-black font-semibold py-3 px-4 rounded-lg mb-4 hover:bg-gray-100 transition-all duration-300"
            >
              <Youtube className="w-5 h-5 mr-2 inline" />
              Browse on YouTube
            </button>

            <button 
              onClick={handleVerifyWikipedia}
              className="w-full bg-white text-black font-semibold py-3 px-4 rounded-lg mb-4 hover:bg-gray-100 transition-all duration-300"
            >
              <BookOpen className="w-5 h-5 mr-2 inline" />
              Verify on Wikipedia
            </button>
          </div>

          {/* YouTube Videos Section */}
          <div className="bg-black-tertiary/50 border border-charcoal/30 rounded-lg p-4">
            <h3 className="text-white font-semibold mb-3 flex items-center">
              <Youtube className="w-4 h-4 mr-2 text-gold" />
              Recommended Videos
            </h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {youtubeVideos.map((video, index) => (
                <div key={index} className="text-silver text-sm p-3 bg-black-secondary/50 rounded border border-charcoal/30 hover:border-gold/30 transition-colors">
                  {video}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyPage;
