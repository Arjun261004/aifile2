import React from 'react';
import { Brain, FileText, Video, Clock, CheckCircle, Star, TrendingUp, Lightbulb } from 'lucide-react';

const ResultsSection = ({ activeTab, onTabChange, uploadedFiles }) => {
  const tabs = [
    { id: 'summary', label: 'Summary', icon: FileText },
    { id: 'quiz', label: 'Quiz', icon: Brain },
    { id: 'recommendations', label: 'Recommendations', icon: Video },
    { id: 'flashcards', label: 'Flashcards', icon: Clock }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'summary':
        return (
          <div className="space-y-6">
            <div className="luxury-card p-6 rounded-xl">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-sapphire to-sapphire-light rounded-xl flex items-center justify-center shadow-sapphire">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-3">Document Summary</h3>
                  <div className="bg-black-secondary/50 rounded-lg p-4 border border-charcoal/30">
                    <p className="text-silver leading-relaxed">
                      Based on your uploaded materials, here's a comprehensive summary of the key concepts:
                    </p>
                    <div className="mt-4 space-y-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-sapphire rounded-full"></div>
                        <span className="text-silver">Machine Learning fundamentals and neural network architectures</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-amethyst rounded-full"></div>
                        <span className="text-silver">Deep learning applications in computer vision and NLP</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-emerald rounded-full"></div>
                        <span className="text-silver">Practical implementation strategies and best practices</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="luxury-card p-6 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold text-white">AI Analysis Score</h4>
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-gold fill-current" />
                  <span className="text-white font-semibold">4.8/5.0</span>
                </div>
              </div>
              <div className="bg-black-secondary/50 rounded-lg p-4 border border-charcoal/30">
                <p className="text-silver text-sm">
                  Content quality assessment: Excellent | Readability: High | Key concepts identified: 12
                </p>
              </div>
            </div>
          </div>
        );

      case 'quiz':
        return (
          <div className="space-y-6">
            <div className="luxury-card p-6 rounded-xl">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-amethyst to-amethyst-light rounded-xl flex items-center justify-center shadow-amethyst">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-4">Generated Quiz Questions</h3>
                  <div className="space-y-4">
                    <div className="bg-black-secondary/50 rounded-lg p-4 border border-charcoal/30">
                      <p className="text-white font-medium mb-3">1. What is the primary function of a neural network?</p>
                      <div className="space-y-2">
                        {['A) Data storage', 'B) Pattern recognition', 'C) File compression', 'D) Network routing'].map((option, index) => (
                          <label key={index} className="flex items-center space-x-3 cursor-pointer group">
                            <input type="radio" name="q1" className="text-amethyst" />
                            <span className="text-silver group-hover:text-white transition-colors">{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="bg-black-secondary/50 rounded-lg p-4 border border-charcoal/30">
                      <p className="text-white font-medium mb-3">2. Which activation function is commonly used in hidden layers?</p>
                      <div className="space-y-2">
                        {['A) Sigmoid', 'B) ReLU', 'C) Tanh', 'D) Linear'].map((option, index) => (
                          <label key={index} className="flex items-center space-x-3 cursor-pointer group">
                            <input type="radio" name="q2" className="text-amethyst" />
                            <span className="text-silver group-hover:text-white transition-colors">{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <button className="btn-primary">
                Submit Quiz
              </button>
            </div>
          </div>
        );

      case 'recommendations':
        return (
          <div className="space-y-6">
            <div className="luxury-card p-6 rounded-xl">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald to-emerald-light rounded-xl flex items-center justify-center shadow-emerald">
                  <Video className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-4">Recommended Learning Resources</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-black-secondary/50 rounded-lg p-4 border border-charcoal/30 hover:border-emerald/40 transition-colors">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-3 h-3 bg-ruby rounded-full"></div>
                        <span className="text-ruby text-sm font-medium">YouTube</span>
                      </div>
                      <h4 className="text-white font-medium mb-2">"Neural Networks Explained"</h4>
                      <p className="text-silver text-sm mb-2">Comprehensive 20-minute overview</p>
                      <div className="flex items-center text-slate text-xs">
                        <TrendingUp className="w-4 h-4 mr-1" />
                        <span>2.1M views</span>
                      </div>
                    </div>

                    <div className="bg-black-secondary/50 rounded-lg p-4 border border-charcoal/30 hover:border-emerald/40 transition-colors">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-3 h-3 bg-emerald rounded-full"></div>
                        <span className="text-emerald text-sm font-medium">Medium</span>
                      </div>
                      <h4 className="text-white font-medium mb-2">"Deep Learning Best Practices"</h4>
                      <p className="text-silver text-sm mb-2">Practical implementation guide</p>
                      <div className="flex items-center text-slate text-xs">
                        <Star className="w-4 h-4 mr-1" />
                        <span>4.9/5 rating</span>
                      </div>
                    </div>

                    <div className="bg-black-secondary/50 rounded-lg p-4 border border-charcoal/30 hover:border-emerald/40 transition-colors">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-3 h-3 bg-sapphire rounded-full"></div>
                        <span className="text-sapphire text-sm font-medium">Coursera</span>
                      </div>
                      <h4 className="text-white font-medium mb-2">"Machine Learning Specialization"</h4>
                      <p className="text-silver text-sm mb-2">Stanford University course</p>
                      <div className="flex items-center text-slate text-xs">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        <span>Certificate available</span>
                      </div>
                    </div>

                    <div className="bg-black-secondary/50 rounded-lg p-4 border border-charcoal/30 hover:border-emerald/40 transition-colors">
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-3 h-3 bg-amethyst rounded-full"></div>
                        <span className="text-amethyst text-sm font-medium">Spotify</span>
                      </div>
                      <h4 className="text-white font-medium mb-2">"AI & Tech Podcast"</h4>
                      <p className="text-silver text-sm mb-2">Weekly insights and discussions</p>
                      <div className="flex items-center text-slate text-xs">
                        <Clock className="w-4 h-4 mr-1" />
                        <span>45 min episodes</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'flashcards':
        return (
          <div className="space-y-6">
            <div className="luxury-card p-6 rounded-xl">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-gold to-gold-light rounded-xl flex items-center justify-center shadow-gold">
                  <Clock className="w-6 h-6 text-black" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-4">Study Flashcards</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-black-secondary/50 rounded-lg p-6 border border-charcoal/30 text-center hover:border-gold/40 transition-colors cursor-pointer group">
                      <div className="w-16 h-16 bg-gradient-to-r from-gold to-gold-light rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                        <Lightbulb className="w-8 h-8 text-black" />
                      </div>
                      <h4 className="text-white font-medium mb-2">Neural Network</h4>
                      <p className="text-silver text-sm">Click to reveal definition</p>
                    </div>

                    <div className="bg-black-secondary/50 rounded-lg p-6 border border-charcoal/30 text-center hover:border-gold/40 transition-colors cursor-pointer group">
                      <div className="w-16 h-16 bg-gradient-to-r from-sapphire to-sapphire-light rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                        <Brain className="w-8 h-8 text-white" />
                      </div>
                      <h4 className="text-white font-medium mb-2">Activation Function</h4>
                      <p className="text-silver text-sm">Click to reveal definition</p>
                    </div>

                    <div className="bg-black-secondary/50 rounded-lg p-6 border border-charcoal/30 text-center hover:border-gold/40 transition-colors cursor-pointer group">
                      <div className="w-16 h-16 bg-gradient-to-r from-amethyst to-amethyst-light rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                        <TrendingUp className="w-8 h-8 text-white" />
                      </div>
                      <h4 className="text-white font-medium mb-2">Backpropagation</h4>
                      <p className="text-silver text-sm">Click to reveal definition</p>
                    </div>

                    <div className="bg-black-secondary/50 rounded-lg p-6 border border-charcoal/30 text-center hover:border-gold/40 transition-colors cursor-pointer group">
                      <div className="w-16 h-16 bg-gradient-to-r from-emerald to-emerald-light rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                        <CheckCircle className="w-8 h-8 text-white" />
                      </div>
                      <h4 className="text-white font-medium mb-2">Overfitting</h4>
                      <p className="text-silver text-sm">Click to reveal definition</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <button className="btn-secondary">
                Create More Flashcards
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (uploadedFiles.length === 0) {
    return (
      <section className="section-padding bg-black-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <div className="luxury-card p-12 rounded-2xl">
            <div className="w-24 h-24 bg-gradient-to-r from-sapphire to-sapphire-light rounded-full flex items-center justify-center mx-auto mb-6 shadow-sapphire">
              <FileText className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">No Files Uploaded Yet</h2>
            <p className="text-silver mb-6">
              Upload your study materials to see AI-generated summaries, quizzes, recommendations, and flashcards.
            </p>
            <button className="btn-primary">
              Upload Files
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding bg-black-secondary">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            AI-Generated Results
          </h2>
          <p className="text-xl text-silver max-w-2xl mx-auto">
            Explore your study materials transformed into interactive learning experiences by AWS Bedrock AI.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center space-x-2 px-6 py-3 mx-2 rounded-xl font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-gold to-emerald text-white shadow-gold'
                  : 'bg-black-tertiary text-silver hover:text-white hover:bg-charcoal/50 border border-charcoal/30'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="animate-fade-in">
          {renderTabContent()}
        </div>

        {/* AWS Bedrock Branding */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center bg-black-primary/80 rounded-full px-6 py-3 border border-gold/30">
            <div className="w-3 h-3 bg-gold rounded-full mr-3 animate-pulse"></div>
            <span className="text-gold text-sm font-medium">Powered by AWS Bedrock AI</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection; 